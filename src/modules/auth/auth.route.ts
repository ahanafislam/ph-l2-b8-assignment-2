import { Router } from "express";
import authController from "./auth.controller";

const router = Router();

const { signup } = authController;

// * /api/v1/auth/signup
router.post("/signup", signup);

const authRoutes = router;

export default authRoutes;