import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import taskRoutes from "./routes/tasks";
import userRoutes from "./routes/users";
import projectRoutes from "./routes/projects";
import { errorHandler } from "./middleware/error-handler";

dotenv.config({ path: "../../.env" });

const app = express();
const PORT = process.env.EXPRESS_PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "api-express", timestamp: new Date().toISOString() });
});

app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Express API running on http://localhost:${PORT}`);
});

export default app;
