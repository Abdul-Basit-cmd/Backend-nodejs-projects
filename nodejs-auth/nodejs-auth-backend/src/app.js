import express from "express";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",  // your Vite frontend URL
  credentials: true,                // REQUIRED — allows cookies (refresh token)
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use(cookieParser());



/**
 * prefix: /api/auth
 * routes: authRouter
 * description: This route will handle all authentication related requests such as login, register, etc.
 */
app.use("/api/auth", authRouter);



export default app;