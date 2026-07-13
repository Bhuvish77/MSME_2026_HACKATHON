import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const schemesTable = pgTable("schemes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  eligibilityIndustry: text("eligibility_industry"),
  eligibilityTurnoverMax: text("eligibility_turnover_max"),
  eligibilityState: text("eligibility_state"),
  eligibilityEmployeeMax: integer("eligibility_employee_max"),
  benefitAmount: text("benefit_amount").notNull(),
  applicationLink: text("application_link").notNull(),
  issuingBody: text("issuing_body").notNull(),
});

export const insertSchemeSchema = createInsertSchema(schemesTable).omit({ id: true });
export type InsertScheme = z.infer<typeof insertSchemeSchema>;
export type Scheme = typeof schemesTable.$inferSelect;
