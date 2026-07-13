import { Router, type IRouter } from "express";
import { and, eq } from "drizzle-orm";
import { db, complianceTasksTable } from "@workspace/db";
import {
  ListComplianceTasksResponse,
  CreateComplianceTaskBody,
  CreateComplianceTaskResponse,
  UpdateComplianceTaskParams,
  UpdateComplianceTaskBody,
  UpdateComplianceTaskResponse,
  DeleteComplianceTaskParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/compliance-tasks", requireAuth, async (req, res): Promise<void> => {
  const tasks = await db
    .select()
    .from(complianceTasksTable)
    .where(eq(complianceTasksTable.clerkUserId, req.userId!))
    .orderBy(complianceTasksTable.dueDate);
  res.json(ListComplianceTasksResponse.parse(tasks));
});

router.post("/compliance-tasks", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateComplianceTaskBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [task] = await db
    .insert(complianceTasksTable)
    .values({
      ...parsed.data,
      dueDate: parsed.data.dueDate.toISOString().slice(0, 10),
      clerkUserId: req.userId!,
    })
    .returning();
  res.status(201).json(CreateComplianceTaskResponse.parse(task));
});

router.patch("/compliance-tasks/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateComplianceTaskParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateComplianceTaskBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [task] = await db
    .update(complianceTasksTable)
    .set({
      ...parsed.data,
      dueDate: parsed.data.dueDate ? parsed.data.dueDate.toISOString().slice(0, 10) : undefined,
    })
    .where(and(eq(complianceTasksTable.id, params.data.id), eq(complianceTasksTable.clerkUserId, req.userId!)))
    .returning();
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(UpdateComplianceTaskResponse.parse(task));
});

router.delete("/compliance-tasks/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteComplianceTaskParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [task] = await db
    .delete(complianceTasksTable)
    .where(and(eq(complianceTasksTable.id, params.data.id), eq(complianceTasksTable.clerkUserId, req.userId!)))
    .returning();
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
