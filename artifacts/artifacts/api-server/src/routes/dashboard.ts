import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import {
  db,
  businessProfilesTable,
  salesRecordsTable,
  expensesTable,
  incomeTable,
  productsTable,
  complianceTasksTable,
  notificationsTable,
} from "@workspace/db";
import { GetDashboardSummaryResponse } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/dashboard-summary", requireAuth, async (req, res): Promise<void> => {
  const userId = req.userId!;
  const now = new Date();
  const thisMonth = now.toISOString().slice(0, 7);
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonth = lastMonthDate.toISOString().slice(0, 7);

  const [profile] = await db
    .select()
    .from(businessProfilesTable)
    .where(eq(businessProfilesTable.clerkUserId, userId));

  const [thisMonthSales, lastMonthSales, incomeRows, expenseRows, products, tasks, notifications] =
    await Promise.all([
      db
        .select({ total: sql<string>`coalesce(sum(${salesRecordsTable.amount}), 0)` })
        .from(salesRecordsTable)
        .where(
          sql`${salesRecordsTable.clerkUserId} = ${userId} and to_char(${salesRecordsTable.date}, 'YYYY-MM') = ${thisMonth}`,
        ),
      db
        .select({ total: sql<string>`coalesce(sum(${salesRecordsTable.amount}), 0)` })
        .from(salesRecordsTable)
        .where(
          sql`${salesRecordsTable.clerkUserId} = ${userId} and to_char(${salesRecordsTable.date}, 'YYYY-MM') = ${lastMonth}`,
        ),
      db.select().from(incomeTable).where(eq(incomeTable.clerkUserId, userId)),
      db.select().from(expensesTable).where(eq(expensesTable.clerkUserId, userId)),
      db.select().from(productsTable).where(eq(productsTable.clerkUserId, userId)),
      db.select().from(complianceTasksTable).where(eq(complianceTasksTable.clerkUserId, userId)),
      db.select().from(notificationsTable).where(eq(notificationsTable.clerkUserId, userId)),
    ]);

  const revenueThisMonth = Number(thisMonthSales[0]?.total ?? 0);
  const revenueLastMonth = Number(lastMonthSales[0]?.total ?? 0);
  const revenueChangePercent =
    revenueLastMonth === 0 ? (revenueThisMonth > 0 ? 100 : 0) : Math.round(((revenueThisMonth - revenueLastMonth) / revenueLastMonth) * 100);

  const totalIncome = incomeRows.reduce((s, r) => s + Number(r.amount), 0);
  const totalExpenses = expenseRows.reduce((s, r) => s + Number(r.amount), 0);
  const cashFlow = totalIncome - totalExpenses;

  const lowStockCount = products.filter((p) => p.currentStock <= p.reorderThreshold).length;

  const todayStr = now.toISOString().slice(0, 10);
  const upcomingDeadlines = tasks
    .filter((t) => t.status === "pending" && t.dueDate >= todayStr)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const unreadNotifications = notifications.filter((n) => !n.read).length;

  const financialScore = totalIncome === 0 ? 50 : Math.max(0, Math.min(100, Math.round(50 + (cashFlow / Math.max(totalIncome, 1)) * 50)));
  const inventoryScore = products.length === 0 ? 60 : Math.max(0, Math.round(100 - (lowStockCount / products.length) * 100));
  const overdue = tasks.filter((t) => t.status === "pending" && t.dueDate < todayStr).length;
  const complianceScore = tasks.length === 0 ? 70 : Math.max(0, Math.round(100 - (overdue / tasks.length) * 100));
  const healthScore = Math.round(financialScore * 0.4 + inventoryScore * 0.3 + complianceScore * 0.3);

  let insightOfTheDay = "Complete your business profile to unlock personalized insights.";
  if (lowStockCount > 0) {
    insightOfTheDay = `${lowStockCount} product${lowStockCount > 1 ? "s are" : " is"} running low on stock — consider reordering soon.`;
  } else if (overdue > 0) {
    insightOfTheDay = `You have ${overdue} overdue compliance task${overdue > 1 ? "s" : ""} — resolve them to avoid penalties.`;
  } else if (revenueChangePercent !== 0) {
    insightOfTheDay = `Revenue is ${revenueChangePercent >= 0 ? "up" : "down"} ${Math.abs(revenueChangePercent)}% compared to last month.`;
  }

  res.json(
    GetDashboardSummaryResponse.parse({
      businessName: profile?.businessName ?? "Your Business",
      healthScore,
      revenueThisMonth,
      revenueChangePercent,
      cashFlow,
      lowStockCount,
      upcomingDeadlines,
      insightOfTheDay,
      unreadNotifications,
    }),
  );
});

export default router;
