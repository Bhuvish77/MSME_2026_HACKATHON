import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, chatMessagesTable, businessProfilesTable } from "@workspace/db";
import { ListChatMessagesResponse, SendChatMessageBody, SendChatMessageResponse } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";
import { askClaude } from "../lib/anthropic";

const router: IRouter = Router();

router.get("/chat/messages", requireAuth, async (req, res): Promise<void> => {
  const messages = await db
    .select()
    .from(chatMessagesTable)
    .where(eq(chatMessagesTable.clerkUserId, req.userId!))
    .orderBy(chatMessagesTable.createdAt);
  res.json(ListChatMessagesResponse.parse(messages));
});

router.post("/chat/messages", requireAuth, async (req, res): Promise<void> => {
  const parsed = SendChatMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  await db.insert(chatMessagesTable).values({
    clerkUserId: req.userId!,
    role: "user",
    content: parsed.data.content,
  });

  const [profile] = await db
    .select()
    .from(businessProfilesTable)
    .where(eq(businessProfilesTable.clerkUserId, req.userId!));

  const system = `You are Saathi, a friendly and knowledgeable AI business co-pilot for Indian MSMEs (micro, small, and medium enterprises). ${
    profile
      ? `The user runs "${profile.businessName}", a ${profile.industry} business in ${profile.state} with turnover range ${profile.turnoverRange} and ${profile.employeeCount} employees.`
      : "The user has not yet completed their business profile."
  } Give practical, concise advice about GST/compliance, government schemes, inventory, sales, and financial planning relevant to Indian MSMEs. Keep replies conversational and to the point.`;

  let content: string;
  try {
    content = await askClaude(system, parsed.data.content);
  } catch (err) {
    req.log.error({ err }, "Anthropic request failed");
    content = "Sorry, I couldn't reach the AI assistant right now. Please try again in a moment.";
  }

  const [assistantMessage] = await db
    .insert(chatMessagesTable)
    .values({ clerkUserId: req.userId!, role: "assistant", content })
    .returning();

  res.json(SendChatMessageResponse.parse(assistantMessage));
});

export default router;
