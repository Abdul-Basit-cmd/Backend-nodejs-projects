import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.post("/register", authController.register);
authRouter.post("/login", authController.login);
authRouter.get("/refresh-token", authController.refreshToken);
authRouter.get("/profile", authMiddleware, authController.getMe);
authRouter.get("/sessions", authMiddleware, authController.getUserSessions);
authRouter.post("/logout", authController.logout);

export default authRouter;

