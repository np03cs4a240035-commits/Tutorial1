import { Router } from "express";

import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} from "../controllers/authController.js";

import authenticate from "../middleware/auth.js";

import {
  registerRules,
  loginRules,
  handleAuthValidation,
} from "../validators/authValidator.js";

const router = Router();

router.post(
  "/register",
  registerRules,
  handleAuthValidation,
  registerUser
);

router.post(
  "/login",
  loginRules,
  handleAuthValidation,
  loginUser
);

router.get("/me", authenticate, getCurrentUser);

router.post("/logout", logoutUser);

export default router;