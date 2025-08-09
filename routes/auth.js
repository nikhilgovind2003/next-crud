import { Router } from "express";
import AuthController from "../controller/authController.js";
import {
  validateLogin,
  validateUser,
} from "../validations/validations.js";
import { validateMiddleware } from "../middleware/validate.js";
const router = Router();

router.post(
  "/login",
  validateLogin,
  validateMiddleware,
  AuthController.login
);
router.post(
  "/register",
  validateUser,
  validateMiddleware,
  AuthController.register
);



export default router;
