import express from "express";
import { z } from "zod";
import { healthRouter } from "./routes/health";
import { authRouter } from "./routes/auth";
import { cycleRouter } from "./routes/cycles";
import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";

z.config(z.locales.fr());

export const app = express();

app.use(express.json());
app.use("/api", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/cycles", cycleRouter);
app.use(notFound);
app.use(errorHandler);