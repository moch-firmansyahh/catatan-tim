import cors from "cors";
import express from "express";
import { env } from "./config/env";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";
import { noteRouter } from "./routes/note.routes";

const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    appName: env.appName,
    environment: env.nodeEnv,
  });
});

app.use("/api/notes", noteRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export { app };
