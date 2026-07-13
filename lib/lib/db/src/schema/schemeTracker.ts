import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const schemeTrackerTable = pgTable("scheme_tracker", {
  id: serial("id").primaryKey(),
  clerkUserId: text("clerk_user_id").notNull(),
  schemeId: integer("scheme_id").notNull(),
  status: text("status").notNull().default("interested"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertSchemeTrackerSchema = createInsertSchema(schemeTrackerTable).omit({
  id: true,
  clerkUserId: true,
  updatedAt: true,
});
export type InsertSchemeTracker = z.infer<typeof insertSchemeTrackerSchema>;
export type SchemeTracker = typeof schemeTrackerTable.$inferSelect;
