import express from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getUpcomingDeadlines,
} from "../controllers/taskController";


const router = express.Router();
import { authenticate } from "../middleware/auth";

router.get("/", authenticate, getTasks);
router.post("/", authenticate, createTask);
router.put("/:id", authenticate, updateTask);
router.delete("/:id", authenticate, deleteTask);
router.get("/upcoming-deadlines", authenticate, getUpcomingDeadlines);
export default router;