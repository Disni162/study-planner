import { Request, Response } from "express";
import Task from "../models/taskModel";

export const getAnalytics = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = (req as any).user.sub;

    const tasks = await Task.find({ userId });

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
      (task: any) => task.completed
    ).length;

    const pendingTasks =
      totalTasks - completedTasks;

    const productivity =
      totalTasks > 0
        ? Math.round(
            (completedTasks / totalTasks) * 100
          )
        : 0;

    const highPriorityTasks = tasks.filter(
      (task: any) => task.priority === "high"
    ).length;

    const upcomingDeadlines = tasks.filter(
      (task: any) =>
        task.deadline &&
        !task.completed &&
        new Date(task.deadline) >= new Date()
    ).length;

    const subjectCounts: Record<
      string,
      number
    > = {};

    tasks.forEach((task: any) => {
      const subject =
        task.subject || "Other";

      subjectCounts[subject] =
        (subjectCounts[subject] || 0) + 1;
    });

    const tasksPerSubject =
      Object.keys(subjectCounts).map(
        (subject) => ({
          subject,
          tasks: subjectCounts[subject],
        })
      );

    return res.status(200).json({
      success: true,
      totalTasks,
      completedTasks,
      pendingTasks,
      productivity,
      highPriorityTasks,
      upcomingDeadlines,
      tasksPerSubject,
    });
  } catch (error: any) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch analytics",
    });
  }
};