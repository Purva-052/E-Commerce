import bcrypt from "bcryptjs";

import { AppDataSource } from "../config/db.js";
import { User } from "../entities/User.js";

export const getUsers = async (req, res) => {
  try {
    const userRepository = AppDataSource.getRepository(User);

    const users = await userRepository.find({
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "Name, email, and password are required",
      });
    }

    const userRepository = AppDataSource.getRepository(User);

    const existingUser = await userRepository.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        error: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    await userRepository.save(user);

    const { password: _, ...userData } = user;

    res.status(201).json(userData);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
