import { Router } from "express";
import authController from "./auth.controller";

const router = Router();

const { signup, login } = authController;

//* /api/v1/auth/signup
router.post("/signup", signup);

//* /api/v1/auth/login
router.post("/login", login);

const authRoutes = router;

export default authRoutes;
