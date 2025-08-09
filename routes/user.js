// routers for user

import express from 'express';
import UserController from '../controller/userController.js';

const router = express.Router();


router.get("/", UserController.getAllUsers);
router.get("/:id", UserController.getUserById);

export default router;