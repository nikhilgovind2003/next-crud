import { Router } from 'express';
import TaskController from '../controller/taskController.js';
const router = Router();

router.get('/test', TaskController.get);
router.get('/:id', TaskController.getById);
router.post('/', TaskController.create);
router.put('/:id', TaskController.update);
router.delete('/:id', TaskController.delete);

export default router;
