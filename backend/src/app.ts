import express from "express";
import { healthRouter } from "./routes/health";
import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";

export const app = express();

app.use(express.json());
app.use("/api", healthRouter);
app.use(notFound);
app.use(errorHandler);