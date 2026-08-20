import Express from "express";
import { apiLogin, apiRegister, createOrganization, refreshUserToken, userLogin, userRegister } from "../../controller/auth.controller.js";
import authMiddleware from "../../middleware/authMiddleware.js";

const router = Express.Router();

router.post("/api/login", apiLogin);
router.post("/api/register", authMiddleware, apiRegister);

router.post("/user/login", userLogin);
router.post("/user/register", userRegister);
router.post("/user/refreshtoken", authMiddleware, refreshUserToken);

router.post("/organization/register", authMiddleware, createOrganization);

export default router;