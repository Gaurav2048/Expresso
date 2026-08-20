import Express from "express";
import authRouter from "./auth/index.js";
import logRouter from "./logs/index.js";

const router = Express.Router();

router.use("/auth", authRouter);
router.use("/logs", logRouter);

export default router;