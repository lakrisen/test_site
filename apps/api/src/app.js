import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { attemptsRouter } from "./routes/attempts.js";
import { healthRouter } from "./routes/health.js";
import { sessionsRouter } from "./routes/sessions.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: config.allowedOrigin }));
  app.use(express.json());

  app.use("/api/health", healthRouter);
  app.use("/api/sessions", sessionsRouter);
  app.use("/api/attempts", attemptsRouter);

  app.use((request, response) => {
    response.status(404).json({
      error: `Route not found: ${request.method} ${request.path}`
    });
  });

  return app;
}
