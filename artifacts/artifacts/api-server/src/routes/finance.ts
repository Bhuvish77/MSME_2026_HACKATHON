import { Router, type IRouter } from "express";
import { and, eq, sql } from "drizzle-orm";
import { db, expensesTable, incomeTable } from "@workspace/db";
import {
  ListExpensesResponse,
  CreateExpenseBody,
  CreateExpenseResponse,
  DeleteExpenseParams,
  ListIncomeResponse,
  CreateIncomeBody,
  CreateIncomeResponse,
  DeleteIncomeParams,
  GetFinanceSummaryResponse,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

const toNum = (v: unknown) => Number(v);

router.get("/expenses", requireAuth, async (req, res): Promise<void> => {
  const expenses = await db
    .select()
    .from(expensesTable)
    .where(eq(expensesTable.clerkUserId, req.userId!))
    .orderBy(expensesTable.date);
  res.json(ListExpensesResponse.parse(expenses.map((r) => ({ ...r, amount: toNum(r.amount) }))));
});

router.post("/expenses", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateExpenseBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [expense] = await db
    .insert(expensesTable)
    .values({
      ...parsed.data,
      date: parsed.data.date.toISOString().slice(0, 10),
      amount: String(parsed.data.amount),
      clerkUserId: req.userId!,
    })
    .returning();
  res.status(201).json(CreateExpenseResponse.parse({ ...expense, amount: toNum(expense.amount) }));
});

router.delete("/expenses/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteExpenseParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [expense] = await db
    .delete(expensesTable)
    .where(and(eq(expensesTable.id, params.data.id), eq(expensesTable.clerkUserId, req.userId!)))
    .returning();
  if (!expense) {
    res.status(404).json({ error: "Expense not found" });
    return;
  }
  res.sendStatus(204);
});

router.get("/income", requireAuth, async (req, res): Promise<void> => {
  const income = await db
    .select()
    .from(incomeTable)
    .where(eq(incomeTable.clerkUserId, req.userId!))
    .orderBy(incomeTable.date);
  res.json(ListIncomeResponse.parse(income.map((r) => ({ ...r, amount: toNum(r.amount) }))));
});

router.post("/income", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateIncomeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [income] = await db
    .insert(incomeTable)
    .values({
      ...parsed.data,
      date: parsed.data.date.toISOString().slice(0, 10),
      amount: String(parsed.data.amount),
      clerkUserId: req.userId!,
    })
    .returning();
  res.status(201).json(CreateIncomeResponse.parse({ ...income, amount: toNum(income.amount) }));
});

router.delete("/income/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteIncomeParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [income] = await db
    .delete(incomeTable)
    .where(and(eq(incomeTable.id, params.data.id), eq(incomeTable.clerkUserId, req.userId!)))
    .returning();
  if (!income) {
    res.status(404).json({ error: "Income not found" });
    return;
  }
  res.sendStatus(204);
});

router.get("/finance/summary", requireAuth, async (req, res): Promise<void> => {
  const userId = req.userId!;

  const [incomeRows, expenseRows] = await Promise.all([
    db.select().from(incomeTable).where(eq(incomeTable.clerkUserId, userId)),
    db.select().from(expensesTable).where(eq(expensesTable.clerkUserId, userId)),
  ]);

  const totalIncome = incomeRows.reduce((s, r) => s + Number(r.amount), 0);
  const totalExpenses = expenseRows.reduce((s, r) => s + Number(r.amount), 0);

  const monthMap = new Map<string, { income: number; expenses: number }>();
  for (const r of incomeRows) {
    const month = r.date.slice(0, 7);
    const entry = monthMap.get(month) ?? { income: 0, expenses: 0 };
    entry.income += Number(r.amount);
    monthMap.set(month, entry);
  }
  for (const r of expenseRows) {
    const month = r.date.slice(0, 7);
    const entry = monthMap.get(month) ?? { income: 0, expenses: 0 };
    entry.expenses += Number(r.amount);
    monthMap.set(month, entry);
  }
  const cashFlow = Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, v]) => ({ month, income: v.income, expenses: v.expenses }));

  const categoryMap = new Map<string, number>();
  for (const r of expenseRows) {
    categoryMap.set(r.category, (categoryMap.get(r.category) ?? 0) + Number(r.amount));
  }
  const expenseByCategory = Array.from(categoryMap.entries()).map(([category, total]) => ({
    category,
    total,
  }));

  res.json(
    GetFinanceSummaryResponse.parse({
      totalIncome,
      totalExpenses,
      netProfit: totalIncome - totalExpenses,
      cashFlow,
      expenseByCategory,
    }),
  );
});

export default router;
