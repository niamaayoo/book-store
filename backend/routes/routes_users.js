import express from "express";
import { login, profile, register } from "../controllers/user_controller.js";
import { verifyToken } from "../middleware/auth_middleware.js";

const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.get("/profile", verifyToken, profile);

export default userRouter;
