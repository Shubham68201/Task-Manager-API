import express from "express";
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  markComplete,
  deleteTask,
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/", getAllTasks);
router.get("/:id", getTaskById);
router.post("/", createTask);
router.put("/:id", updateTask);
router.patch("/:id/complete", markComplete);
router.delete("/:id", deleteTask);

export default router;
