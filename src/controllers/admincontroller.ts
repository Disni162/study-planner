import { Request, Response } from "express";
import { UserModel } from "../models/userModel";
import Task from "../models/taskModel";
import { SubjectModel } from "../models/subjectModel";

/* GET ALL USERS */
export const getAllUsers = async (
  req: Request,
  res: Response
) => {
  try {
    const users = await UserModel.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* DELETE USER */
export const deleteUser = async (
  req: Request,
  res: Response
) => {
  try {
    await UserModel.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* DASHBOARD STATS */
export const getDashboardStats = async (
  req: Request,
  res: Response
) => {
  try {
    const totalUsers =
      await UserModel.countDocuments();

    const totalTasks =
      await Task.countDocuments();

    const completedTasks =
      await Task.countDocuments({
        completed: true,
      });

    const totalSubjects =
      await SubjectModel.countDocuments();

    const pendingTasks =
      totalTasks - completedTasks;

    res.status(200).json({
      totalUsers,
      totalTasks,
      completedTasks,
      pendingTasks,
      totalSubjects,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const getReportData = async (
  req: Request,
  res: Response
) => {
  try {
    const totalUsers =
      await UserModel.countDocuments();

    const totalSubjects =
      await SubjectModel.countDocuments();

    const totalTasks =
      await Task.countDocuments();

    const completedTasks =
      await Task.countDocuments({
        completed: true,
      });

    const pendingTasks =
      totalTasks - completedTasks;

    res.status(200).json({
      totalUsers,
      totalSubjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      generatedAt: new Date(),
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};