import Express from "express";
import { registerLog } from "../../controller/logs.controller.js";
import logMiddleware from "../../middleware/logMiddleware.js";

const router = Express.Router();

router.post("/register", logMiddleware, registerLog);

export default router;