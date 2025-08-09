// routers for user

import express from 'express';
import UserController from '../controller/userController.js';
import { validateUser } from '../validations/validations.js';
import { validateMiddleware } from '../middleware/validate.js';

const router = express.Router();


router.get("/", UserController.getAllUsers);
router.post("/",validateUser, validateMiddleware, UserController.createUser);
router.get("/:id", UserController.getUserById);
router.put("/:id", UserController.updateUser);
router.delete("/:id", UserController.deleteUser);

export default router;