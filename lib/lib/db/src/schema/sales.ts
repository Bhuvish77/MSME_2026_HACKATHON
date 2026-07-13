import { pgTable, text, serial, integer, numeric, date, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const salesRecordsTable = pgTable("sales_records", {
  id: serial("id").primaryKey(),
  clerkUserId: text("clerk_user_id").notNull(),
  productId: integer("product_id"),
  date: date("date", { mode: "string" }).notNull(),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  quantity: integer("quantity").notNull().default(1),
  category: text("category").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertSalesRecordSchema = createInsertSchema(salesRecordsTable).omit({
  id: true,
  clerkUserId: true,
  createdAt: true,
});
export type InsertSalesRecord = z.infer<typeof insertSalesRecordSchema>;
export type SalesRecord = typeof salesRecordsTable.$inferSelect;
