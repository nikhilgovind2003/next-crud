import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { models } from "../models/index.js";
const User = models.User;
const generateAuthToken = (user) => {
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return token;
};

class AuthController {
  // Login logic
  static async login(req, res) {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ where: { email } });
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Generate token logic here
      const token = generateAuthToken(user);

      res.status(200).json({ message: "Login successful", user, token });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // Registration logic
  static async register(req, res) {
    const data = req.body;
    try {
      const existingUser = await User.findOne({ where: { email: data.email } });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const hashedPassword = await bcrypt.hash(data.password, 10);
      const newUser = await User.create({ ...data, password: hashedPassword });

      res
        .status(201)
        .json({ message: "User registered successfully", user: newUser });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default AuthController;
