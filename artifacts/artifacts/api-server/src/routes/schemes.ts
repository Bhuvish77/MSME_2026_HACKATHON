import { Router, type IRouter } from "express";
import { and, eq } from "drizzle-orm";
import { db, schemesTable, schemeTrackerTable, businessProfilesTable } from "@workspace/db";
import {
  ListSchemesResponse,
  ListSchemeTrackerResponse,
  TrackSchemeBody,
  TrackSchemeResponse,
  UpdateSchemeTrackerParams,
  UpdateSchemeTrackerBody,
  UpdateSchemeTrackerResponse,
  DeleteSchemeTrackerParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

function computeMatch(
  scheme: typeof schemesTable.$inferSelect,
  profile: typeof businessProfilesTable.$inferSelect | undefined,
): number {
  if (!profile) return 50;
  let score = 40;
  let checks = 0;
  if (scheme.eligibilityIndustry) {
    checks++;
    if (scheme.eligibilityIndustry.toLowerCase() === profile.industry.toLowerCase()) score += 20;
  }
  if (scheme.eligibilityState) {
    checks++;
    if (scheme.eligibilityState.toLowerCase() === profile.state.toLowerCase()) score += 20;
  }
  if (scheme.eligibilityEmployeeMax != null) {
    checks++;
    if (profile.employeeCount <= scheme.eligibilityEmployeeMax) score += 20;
  }
  if (checks === 0) return 75;
  return Math.min(100, score);
}

router.get("/schemes", requireAuth, async (req, res): Promise<void> => {
  const [profile] = await db
    .select()
    .from(businessProfilesTable)
    .where(eq(businessProfilesTable.clerkUserId, req.userId!));
  const schemes = await db.select().from(schemesTable);
  const withMatch = schemes
    .map((s) => ({ ...s, matchPercent: computeMatch(s, profile) }))
    .sort((a, b) => b.matchPercent - a.matchPercent);
  res.json(ListSchemesResponse.parse(withMatch));
});

router.get("/scheme-tracker", requireAuth, async (req, res): Promise<void> => {
  const entries = await db
    .select()
    .from(schemeTrackerTable)
    .where(eq(schemeTrackerTable.clerkUserId, req.userId!));

  const results = await Promise.all(
    entries.map(async (entry) => {
      const [scheme] = await db.select().from(schemesTable).where(eq(schemesTable.id, entry.schemeId));
      return { ...entry, scheme };
    }),
  );
  res.json(ListSchemeTrackerResponse.parse(results.filter((r) => r.scheme)));
});

router.post("/scheme-tracker", requireAuth, async (req, res): Promise<void> => {
  const parsed = TrackSchemeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [scheme] = await db.select().from(schemesTable).where(eq(schemesTable.id, parsed.data.schemeId));
  if (!scheme) {
    res.status(400).json({ error: "Scheme not found" });
    return;
  }
  const [entry] = await db
    .insert(schemeTrackerTable)
    .values({ ...parsed.data, clerkUserId: req.userId! })
    .returning();
  res.status(201).json(TrackSchemeResponse.parse({ ...entry, scheme }));
});

router.patch("/scheme-tracker/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateSchemeTrackerParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateSchemeTrackerBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [entry] = await db
    .update(schemeTrackerTable)
    .set(parsed.data)
    .where(and(eq(schemeTrackerTable.id, params.data.id), eq(schemeTrackerTable.clerkUserId, req.userId!)))
    .returning();
  if (!entry) {
    res.status(404).json({ error: "Tracker entry not found" });
    return;
  }
  const [scheme] = await db.select().from(schemesTable).where(eq(schemesTable.id, entry.schemeId));
  res.json(UpdateSchemeTrackerResponse.parse({ ...entry, scheme }));
});

router.delete("/scheme-tracker/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteSchemeTrackerParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [entry] = await db
    .delete(schemeTrackerTable)
    .where(and(eq(schemeTrackerTable.id, params.data.id), eq(schemeTrackerTable.clerkUserId, req.userId!)))
    .returning();
  if (!entry) {
    res.status(404).json({ error: "Tracker entry not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
