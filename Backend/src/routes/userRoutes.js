import express from "express";
import {
  getUsers,
  createUser,
} from "../controllers/userController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticate, getUsers);
router.post("/", createUser);

export default router;