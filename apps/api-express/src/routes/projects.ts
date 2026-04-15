import { Router } from "express";
import { ProjectRepository } from "../repositories/project.repository";
import { asyncHandler } from "../middleware/async-handler";
import { AppError } from "../errors/app-error";

const router = Router();
const projectRepo = new ProjectRepository();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const projects = await projectRepo.findAll();
    res.json(projects);
  })
);

// GET /projects/:id — Returns project with its tasks
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const result = await projectRepo.findByIdWithTasks(Number(req.params.id));
    if (!result) throw AppError.notFound("Project");
    res.json(result);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    if (!req.body.name) throw AppError.badRequest("Name is required");
    const project = await projectRepo.create(req.body);
    res.status(201).json(project);
  })
);

router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const project = await projectRepo.update(Number(req.params.id), req.body);
    if (!project) throw AppError.notFound("Project");
    res.json(project);
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const project = await projectRepo.delete(Number(req.params.id));
    if (!project) throw AppError.notFound("Project");
    res.status(204).send();
  })
);

export default router;
