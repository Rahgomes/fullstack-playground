import { Router } from "express";
import { TaskRepository } from "../repositories/task.repository";
import { asyncHandler } from "../middleware/async-handler";
import { AppError } from "../errors/app-error";
import { TaskFilters } from "../types";

const router = Router();
const taskRepo = new TaskRepository();

// GET /tasks — List all tasks with optional filters
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const filters: TaskFilters = req.query;
    const tasks = await taskRepo.findAll(filters);
    res.json(tasks);
  })
);

// GET /tasks/:id — Get a single task
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const task = await taskRepo.findById(Number(req.params.id));
    if (!task) throw AppError.notFound("Task");
    res.json(task);
  })
);

// POST /tasks — Create a new task
router.post(
  "/",
  asyncHandler(async (req, res) => {
    if (!req.body.title) throw AppError.badRequest("Title is required");
    const task = await taskRepo.create(req.body);
    res.status(201).json(task);
  })
);

// PUT /tasks/:id — Update a task
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const task = await taskRepo.update(Number(req.params.id), req.body);
    if (!task) throw AppError.notFound("Task");
    res.json(task);
  })
);

// DELETE /tasks/:id — Remove a task
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const task = await taskRepo.delete(Number(req.params.id));
    if (!task) throw AppError.notFound("Task");
    res.status(204).send();
  })
);

export default router;
