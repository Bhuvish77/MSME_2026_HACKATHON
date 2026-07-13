import { Router, type IRouter } from "express";
import { and, eq } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";
import {
  ListProductsResponse,
  CreateProductBody,
  CreateProductResponse,
  UpdateProductParams,
  UpdateProductBody,
  UpdateProductResponse,
  DeleteProductParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

const toNum = (v: unknown) => Number(v);
const coerceProduct = <T extends { unitPrice: unknown; unitCost: unknown }>(r: T) => ({
  ...r,
  unitPrice: toNum(r.unitPrice),
  unitCost: toNum(r.unitCost),
});

router.get("/products", requireAuth, async (req, res): Promise<void> => {
  const products = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.clerkUserId, req.userId!))
    .orderBy(productsTable.createdAt);
  res.json(ListProductsResponse.parse(products.map(coerceProduct)));
});

router.post("/products", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [product] = await db
    .insert(productsTable)
    .values({
      ...parsed.data,
      unitPrice: String(parsed.data.unitPrice),
      unitCost: String(parsed.data.unitCost),
      clerkUserId: req.userId!,
    })
    .returning();
  res.status(201).json(CreateProductResponse.parse(coerceProduct(product)));
});

router.patch("/products/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [product] = await db
    .update(productsTable)
    .set({
      ...parsed.data,
      unitPrice: parsed.data.unitPrice !== undefined ? String(parsed.data.unitPrice) : undefined,
      unitCost: parsed.data.unitCost !== undefined ? String(parsed.data.unitCost) : undefined,
    })
    .where(and(eq(productsTable.id, params.data.id), eq(productsTable.clerkUserId, req.userId!)))
    .returning();
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(UpdateProductResponse.parse(coerceProduct(product)));
});

router.delete("/products/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [product] = await db
    .delete(productsTable)
    .where(and(eq(productsTable.id, params.data.id), eq(productsTable.clerkUserId, req.userId!)))
    .returning();
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
