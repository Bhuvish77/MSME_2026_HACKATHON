import { Router, type IRouter } from "express";
import { eq, gte, sql } from "drizzle-orm";
import {
  db,
  salesRecordsTable,
  expensesTable,
  incomeTable,
  productsTable,
  complianceTasksTable,
  schemesTable,
  businessProfilesTable,
} from "@workspace/db";
import {
  GetSalesForecastResponse,
  GetHealthScoreResponse,
  ExplainComplianceTermBody,
  ExplainComplianceTermResponse,
  ExplainSchemeMatchParams,
  ExplainSchemeMatchResponse,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";
import { askClaude } from "../lib/anthropic";

const router: IRouter = Router();

router.get("/insights/forecast", requireAuth, async (req, res): Promise<void> => {
  const userId = req.userId!;
  const since = new Date();
  since.setMonth(since.getMonth() - 5);
  const sinceStr = since.toISOString().slice(0, 7) + "-01";

  const rows = await db
    .select({
      month: sql<string>`to_char(${salesRecordsTable.date}, 'YYYY-MM')`.as("month"),
      total: sql<string>`sum(${salesRecordsTable.amount})`.as("total"),
    })
    .from(salesRecordsTable)
    .where(sql`${salesRecordsTable.clerkUserId} = ${userId} and ${salesRecordsTable.date} >= ${sinceStr}`)
    .groupBy(sql`to_char(${salesRecordsTable.date}, 'YYYY-MM')`)
    .orderBy(sql`to_char(${salesRecordsTable.date}, 'YYYY-MM')`);

  const historical = rows.map((r) => ({ month: r.month, total: Number(r.total) }));
  const totals = historical.map((h) => h.total);
  const avg = totals.length ? totals.reduce((a, b) => a + b, 0) / totals.length : 0;
  const trend =
    totals.length >= 2 ? (totals[totals.length - 1] - totals[0]) / Math.max(1, totals.length - 1) : 0;

  const forecast = Array.from({ length: 4 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + (i + 1) * 7);
    return { date: d.toISOString().slice(0, 10), amount: Math.max(0, Math.round(avg + trend * (i + 1))) };
  });

  let explanation = "Not enough sales history yet to generate a detailed forecast narrative.";
  if (historical.length > 0) {
    try {
      explanation = await askClaude(
        "You are a business analyst for an Indian MSME co-pilot app. Given monthly sales totals in INR, write a short 2-3 sentence forecast narrative in plain English explaining the trend and what to expect next month. Do not use markdown.",
        `Monthly sales totals: ${JSON.stringify(historical)}`,
      );
    } catch (err) {
      req.log.error({ err }, "Anthropic forecast explanation failed");
    }
  }

  res.json(GetSalesForecastResponse.parse({ historical, forecast, explanation }));
});

router.get("/insights/health-score", requireAuth, async (req, res): Promise<void> => {
  const userId = req.userId!;

  const [incomeRows, expenseRows, products, tasks] = await Promise.all([
    db.select().from(incomeTable).where(eq(incomeTable.clerkUserId, userId)),
    db.select().from(expensesTable).where(eq(expensesTable.clerkUserId, userId)),
    db.select().from(productsTable).where(eq(productsTable.clerkUserId, userId)),
    db.select().from(complianceTasksTable).where(eq(complianceTasksTable.clerkUserId, userId)),
  ]);

  const totalIncome = incomeRows.reduce((s, r) => s + Number(r.amount), 0);
  const totalExpenses = expenseRows.reduce((s, r) => s + Number(r.amount), 0);
  const netProfit = totalIncome - totalExpenses;
  const financialScore = totalIncome === 0 ? 50 : Math.max(0, Math.min(100, Math.round(50 + (netProfit / Math.max(totalIncome, 1)) * 50)));

  const lowStock = products.filter((p) => p.currentStock <= p.reorderThreshold).length;
  const inventoryScore = products.length === 0 ? 60 : Math.max(0, Math.round(100 - (lowStock / products.length) * 100));

  const overdue = tasks.filter((t) => t.status === "pending" && t.dueDate < new Date().toISOString().slice(0, 10)).length;
  const complianceScore = tasks.length === 0 ? 70 : Math.max(0, Math.round(100 - (overdue / tasks.length) * 100));

  const score = Math.round(financialScore * 0.4 + inventoryScore * 0.3 + complianceScore * 0.3);

  let explanation = "Complete your profile and start logging data to get a personalized health score breakdown.";
  try {
    explanation = await askClaude(
      "You are a business analyst for an Indian MSME co-pilot app. Given a business health score breakdown (0-100 scale for financial, inventory, and compliance health), write a short 2-3 sentence plain-English explanation of the overall score and one actionable tip to improve it. Do not use markdown.",
      `Overall: ${score}, Financial: ${financialScore}, Inventory: ${inventoryScore}, Compliance: ${complianceScore}`,
    );
  } catch (err) {
    req.log.error({ err }, "Anthropic health score explanation failed");
  }

  res.json(GetHealthScoreResponse.parse({ score, financialScore, inventoryScore, complianceScore, explanation }));
});

router.post("/insights/explain-term", requireAuth, async (req, res): Promise<void> => {
  const parsed = ExplainComplianceTermBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  let explanation: string;
  try {
    explanation = await askClaude(
      "You are a compliance expert for Indian MSMEs. Explain the given GST or tax/compliance term in 2-4 simple sentences a small business owner would understand, in plain English, no markdown.",
      parsed.data.term,
    );
  } catch (err) {
    req.log.error({ err }, "Anthropic explain-term failed");
    explanation = "Sorry, I couldn't fetch an explanation right now. Please try again shortly.";
  }
  res.json(ExplainComplianceTermResponse.parse({ explanation }));
});

router.get("/insights/scheme-match-explain/:schemeId", requireAuth, async (req, res): Promise<void> => {
  const params = ExplainSchemeMatchParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [scheme] = await db.select().from(schemesTable).where(eq(schemesTable.id, params.data.schemeId));
  if (!scheme) {
    res.status(404).json({ error: "Scheme not found" });
    return;
  }
  const [profile] = await db
    .select()
    .from(businessProfilesTable)
    .where(eq(businessProfilesTable.clerkUserId, req.userId!));

  let explanation: string;
  try {
    explanation = await askClaude(
      "You are a government schemes advisor for Indian MSMEs. Explain in 2-4 plain-English sentences why this scheme is or isn't a good fit for the given business profile, and what the business should do next. No markdown.",
      `Scheme: ${JSON.stringify(scheme)}\nBusiness profile: ${JSON.stringify(profile ?? "not provided")}`,
    );
  } catch (err) {
    req.log.error({ err }, "Anthropic scheme match explain failed");
    explanation = "Sorry, I couldn't fetch an explanation right now. Please try again shortly.";
  }
  res.json(ExplainSchemeMatchResponse.parse({ explanation }));
});

export default router;
