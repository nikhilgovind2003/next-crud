import { Router } from 'express';
import TaskController from '../controller/taskController.js';
import { validateToken } from '../middleware/auth.js';
const router = Router();

router.put('/:id', TaskController.update);
router.get('/', TaskController.get);

router.use(validateToken); // Apply token validation middleware to all routes
router.get('/user', TaskController.getByUserId);
router.get('/:id', TaskController.getById);
router.post('/', TaskController.create);
router.delete('/:id', TaskController.delete);

export default router;
