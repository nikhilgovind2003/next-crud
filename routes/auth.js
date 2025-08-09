import { Router } from 'express';
import AuthController from '../controller/authController.js';
import { validateToken } from '../middleware/auth.js';
const router = Router();

router.post("/login", validateToken, AuthController.login);
router.post("/register", AuthController.register);

export default router;
