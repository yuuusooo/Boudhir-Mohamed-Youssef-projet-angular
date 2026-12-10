import express from "express";
import swaggerUi from "swagger-ui-express";
import { z } from "zod";
import { swaggerSpec } from "./config/swagger";
import { healthRouter } from "./routes/health";
import { authRouter } from "./routes/auth";
import { cycleRouter } from "./routes/cycles";
import { requestRouter } from "./routes/requests";
import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";

z.config(z.locales.fr());

export const app = express();

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/api-docs.json", (_req, res) => {
  res.json(swaggerSpec);
});
app.use("/api", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/cycles", cycleRouter);
app.use("/api/requests", requestRouter);
app.use(notFound);
app.use(errorHandler);