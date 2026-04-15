import { Router } from "express";
import { UserRepository } from "../repositories/user.repository";
import { asyncHandler } from "../middleware/async-handler";
import { AppError } from "../errors/app-error";

const router = Router();
const userRepo = new UserRepository();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const users = await userRepo.findAll();
    res.json(users);
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const user = await userRepo.findById(Number(req.params.id));
    if (!user) throw AppError.notFound("User");
    res.json(user);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) throw AppError.badRequest("Name and email are required");
    const user = await userRepo.create(req.body);
    res.status(201).json(user);
  })
);

router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const user = await userRepo.update(Number(req.params.id), req.body);
    if (!user) throw AppError.notFound("User");
    res.json(user);
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const user = await userRepo.delete(Number(req.params.id));
    if (!user) throw AppError.notFound("User");
    res.status(204).send();
  })
);

export default router;
