import { Request, Response } from "express";
import Task from "../models/taskModel";

/* GET TASKS */
export const getTasks = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.sub;

    const tasks = await Task.find({ userId }).sort({
      createdAt: -1,
    });

    res.status(200).json(tasks);
  } catch (err: any) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

/* CREATE TASK */
export const createTask = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.sub;

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      priority: req.body.priority,
      deadline: req.body.deadline,
      subject: req.body.subject,
      userId,
    });

    res.status(201).json(task);
  } catch (err: any) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

/* UPDATE TASK */
export const updateTask = async (req: Request, res: Response) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(task);
  } catch (err: any) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

/* DELETE TASK */
export const deleteTask = async (req: Request, res: Response) => {
  try {
    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

/* UPCOMING DEADLINES */
export const getUpcomingDeadlines = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = (req as any).user.sub;

    const tasks = await Task.find({
      userId,
      completed: false,
      deadline: {
        $gte: new Date(),
      },
    })
      .sort({ deadline: 1 })
      .limit(5);

    res.status(200).json(tasks);
  } catch (err: any) {
    console.log(err);
    res.status(500).json({
      error: err.message,
    });
  }
};