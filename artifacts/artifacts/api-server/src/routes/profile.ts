import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, businessProfilesTable } from "@workspace/db";
import { GetProfileResponse, UpsertProfileBody, UpsertProfileResponse } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/profile", requireAuth, async (req, res): Promise<void> => {
  const [profile] = await db
    .select()
    .from(businessProfilesTable)
    .where(eq(businessProfilesTable.clerkUserId, req.userId!));
  res.json(GetProfileResponse.parse(profile ?? null));
});

router.put("/profile", requireAuth, async (req, res): Promise<void> => {
  const parsed = UpsertProfileBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [existing] = await db
    .select()
    .from(businessProfilesTable)
    .where(eq(businessProfilesTable.clerkUserId, req.userId!));

  let profile;
  if (existing) {
    [profile] = await db
      .update(businessProfilesTable)
      .set(parsed.data)
      .where(eq(businessProfilesTable.clerkUserId, req.userId!))
      .returning();
  } else {
    [profile] = await db
      .insert(businessProfilesTable)
      .values({ ...parsed.data, clerkUserId: req.userId! })
      .returning();
  }

  res.json(UpsertProfileResponse.parse(profile));
});

export default router;
