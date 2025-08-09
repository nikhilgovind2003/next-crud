import { models } from "../models/index.js";
import { Sequelize } from "sequelize";

const User = models.User;
const Profile = models.Profile;
class UserController {
  static async getAllUsers(req, res) {
    try {
      const profiles = await Profile.findAll({
        include: [
          {
            model: User,
            as: 'user',
            attributes: { exclude: ["password"] },
          },
        ],
      });

      res.json({ profiles });
    } catch (error) {
      res.status(500).json({ message: "Error fetching users", error });
    }
  }

  static async getUserById(req, res) {
    try {
      const userId = req.params.id;

      const user = await User.findByPk(userId, {
        attributes: { exclude: ["password"] },
      });

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ message: "Error fetching user", error });
    }
  }

  static async createUser(req, res) {
    try {
      const data = req.body;
      const user = await User.create(data);
      await Profile.create({ userId: user.id, bio: data.bio });

      res.status(201).json({ message: "User created successfully" });
    } catch (err) {
      if (err instanceof Sequelize.UniqueConstraintError) {
        return res.status(400).json({
          error: "Duplicate entry",
          details: err.errors.map((e) => ({
            field: e.path,
            message: `${e.path} must be unique`,
          })),
        });
      }
      console.error(err);
      return res
        .status(500)
        .json({ error: "Internal Server Error", details: err.message });
    }
  }

  static async updateUser(req, res) {
    try {
      const updateData = req.body;
      const userId = req.params.id;

      const user = await User.findByPk(userId);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      await User.update(updateData, {
        where: { id: userId },
      });

      res.status(200).json({ message: "User updated successfully", user });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error updating user", error: error.message });
    }
  }

  static async deleteUser(req, res) {
    try {
      const user = await User.findByPk(req.params.id);

      if (!user) return res.status(404).json({ message: "User not found" });

      await user.destroy();

      res.status(200).json({ message: "User deleted successfully", user });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error deleting user", error: error.message });
    }
  }
}
export default UserController;
