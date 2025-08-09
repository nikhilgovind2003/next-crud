import { models } from "../models/index.js";
const Task = models.Task

class TaskController {
  static async get(req, res, next) {
    try {
      const tasks = await Task.findAll();
      res.json(tasks);
    } catch (err) {
      next(err);
    }
  }

  static async create(req, res, next) {
    try {
      const task = await Task.create(req.body);
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  }

  static async update(req, res, next) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ message: 'Task not found' });
      }
      await task.update(req.body);
      res.json(task);
    } catch (err) {
      next(err);
    }
  }

  static async delete(req, res, next) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ message: 'Task not found' });
      }
      await task.destroy();
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
  static async getById(req, res, next) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ message: 'Task not found' });
      }
      res.json(task);
    } catch (err) {
      next(err);
    }
  }
}

export default TaskController;
