import { Router, type IRouter } from "express";
import { and, eq, gte, sql } from "drizzle-orm";
import { db, salesRecordsTable, productsTable } from "@workspace/db";
import {
  ListSalesResponse,
  CreateSaleBody,
  CreateSaleResponse,
  DeleteSaleParams,
  GetSalesSummaryResponse,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

const toNum = (v: unknown) => Number(v);

router.get("/sales", requireAuth, async (req, res): Promise<void> => {
  const sales = await db
    .select({
      id: salesRecordsTable.id,
      productId: salesRecordsTable.productId,
      productName: productsTable.name,
      date: salesRecordsTable.date,
      amount: salesRecordsTable.amount,
      quantity: salesRecordsTable.quantity,
      category: salesRecordsTable.category,
      createdAt: salesRecordsTable.createdAt,
    })
    .from(salesRecordsTable)
    .leftJoin(productsTable, eq(salesRecordsTable.productId, productsTable.id))
    .where(eq(salesRecordsTable.clerkUserId, req.userId!))
    .orderBy(salesRecordsTable.date);
  res.json(ListSalesResponse.parse(sales.map((r) => ({ ...r, amount: toNum(r.amount) }))));
});

router.get("/sales/summary", requireAuth, async (req, res): Promise<void> => {
  const since = new Date();
  since.setMonth(since.getMonth() - 5);
  const sinceStr = since.toISOString().slice(0, 7) + "-01";

  const rows = await db
    .select({
      month: sql<string>`to_char(${salesRecordsTable.date}, 'YYYY-MM')`.as("month"),
      total: sql<string>`sum(${salesRecordsTable.amount})`.as("total"),
    })
    .from(salesRecordsTable)
    .where(and(eq(salesRecordsTable.clerkUserId, req.userId!), gte(salesRecordsTable.date, sinceStr)))
    .groupBy(sql`to_char(${salesRecordsTable.date}, 'YYYY-MM')`)
    .orderBy(sql`to_char(${salesRecordsTable.date}, 'YYYY-MM')`);

  const summary = rows.map((r) => ({ month: r.month, total: Number(r.total) }));
  res.json(GetSalesSummaryResponse.parse(summary));
});

router.post("/sales", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateSaleBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [sale] = await db
    .insert(salesRecordsTable)
    .values({
      ...parsed.data,
      date: parsed.data.date.toISOString().slice(0, 10),
      amount: String(parsed.data.amount),
      clerkUserId: req.userId!,
    })
    .returning();

  let productName: string | null = null;
  if (sale.productId) {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, sale.productId));
    productName = product?.name ?? null;
    if (product) {
      await db
        .update(productsTable)
        .set({ currentStock: Math.max(0, product.currentStock - sale.quantity) })
        .where(eq(productsTable.id, product.id));
    }
  }

  res.status(201).json(CreateSaleResponse.parse({ ...sale, amount: toNum(sale.amount), productName }));
});

router.delete("/sales/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteSaleParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [sale] = await db
    .delete(salesRecordsTable)
    .where(and(eq(salesRecordsTable.id, params.data.id), eq(salesRecordsTable.clerkUserId, req.userId!)))
    .returning();
  if (!sale) {
    res.status(404).json({ error: "Sale not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
