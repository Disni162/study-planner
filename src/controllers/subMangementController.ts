import { Request, Response } from "express";
import { SubjectModel } from "../models/subjectModel";

// GET ALL SUBJECTS
export const getAllSubjects = async (req: Request, res: Response) => {
  try {
   const subjects = await SubjectModel.find()
  .populate("userId", "name email")
  .sort({ createdAt: -1 });

    res.status(200).json(subjects);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE SUBJECT
export const deleteSubject = async (req: Request, res: Response) => {
  try {
    const subject = await SubjectModel.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found",
      });
    }

    await SubjectModel.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Subject deleted successfully",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};