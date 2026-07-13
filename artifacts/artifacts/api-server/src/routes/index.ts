import { Router, type IRouter } from "express";
import healthRouter from "./health";
import profileRouter from "./profile";
import productsRouter from "./products";
import salesRouter from "./sales";
import financeRouter from "./finance";
import schemesRouter from "./schemes";
import complianceRouter from "./compliance";
import notificationsRouter from "./notifications";
import chatRouter from "./chat";
import insightsRouter from "./insights";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(profileRouter);
router.use(productsRouter);
router.use(salesRouter);
router.use(financeRouter);
router.use(schemesRouter);
router.use(complianceRouter);
router.use(notificationsRouter);
router.use(chatRouter);
router.use(insightsRouter);
router.use(dashboardRouter);

export default router;
