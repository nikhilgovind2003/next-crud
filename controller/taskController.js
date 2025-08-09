import { models } from "../models/index.js";
const Task = models.Task;

class TaskController {
  static async get(req, res, next) {
    try {
      const tasks = await Task.findAll({
        include: [{ model: models.User, as: "User" }],
      });

      if (!tasks || tasks.length === 0) {
        return res
          .status(404)
          .json({ success: true, message: "You have no tasks" });
      }
      res.json({ success: true, tasks });
    } catch (err) {
      res
        .status(500)
        .json({
          success: false,
          message: "Error fetching task",
          error: err.message,
        });
      next(err);
    }
  }

  static async getByUserId(req, res, next) {
    try {
      const userId = req.userId;

      const tasks = await Task.findAll({
        where: { userId },
      });

      console.log(tasks);

      if (!tasks || tasks.length < 1 || tasks == []) {
        return res.status(400).json({ message: "No Tasks" });
      }

      return res.status(200).json({ success: true, tasks });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
      next(error);
    }
  }


  static async create(req, res, next) {
    try {
      // get user id from token
      const userId = req.userId;
      const tasks = req.body;
      const task = await Task.create({ ...tasks, userId });
      if (!task) {
        return res
          .status(400)
          .json({ success: false, message: "Task creation failed" });
      }

      res.status(201).json({
        success: true,
        message: "Task created successfully",
        task,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: "Error creating task",
        error: err.message,
      });
      next(err);
    }
  }

  static async update(req, res, next) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      await task.update(req.body);
      res.json({
        success: true,
        message: "Task updated successfully",
        task,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: "Error updating task",
        error: err.message,
      });
      next(err);
    }
  }

  static async delete(req, res, next) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      await Task.truncate();
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
  static async getById(req, res, next) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      res.json({ success: true, message: "Task deleted successfully", task });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: "Error fetching task",
        error: err.message,
      });
      next(err);
    }
  }

  static async getByUsers(req, res, next) {
    try {
      const userId = req.params.userId;
      const tasks = await Task.findAll({ where: { userId } });
      res.json(tasks);
    } catch (err) {
      next(err);
    }
  }
}

export default TaskController;
