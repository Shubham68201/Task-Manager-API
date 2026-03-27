import Task from "../models/Task.js";

// GET all tasks
export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET single task
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST create task
export const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, category } = req.body;

    // Validation
    if (!title || title.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Task title cannot be empty" });
    }

    const task = await Task.create({ title, description, dueDate, category });
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// PUT update task
export const updateTask = async (req, res) => {
  try {
    const { title, description, dueDate, category } = req.body;

    if (title !== undefined && title.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Task title cannot be empty" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, dueDate, category },
      { new: true, runValidators: true },
    );

    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// PATCH mark as complete
export const markComplete = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });

    if (task.completed) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Task is already marked as completed",
        });
    }

    task.completed = true;
    await task.save();

    res
      .status(200)
      .json({ success: true, message: "Task marked as completed", data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE task
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    res
      .status(200)
      .json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
