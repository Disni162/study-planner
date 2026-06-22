import { Request, Response } from "express";
import { SubjectModel } from "../models/subjectModel";

/**
 * CREATE SUBJECT
 */
export const createSubject = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.sub;

    const subject = await SubjectModel.create({
      title: req.body.title,
      description: req.body.description,
      color: req.body.color,
      userId,
    });

    res.status(201).json(subject);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET ALL SUBJECTS
 */
export const getSubjects = async (req: Request, res: Response) => {
  try {
   const userId = (req as any).user.sub;

    const subjects = await SubjectModel.find({ userId });

    res.status(200).json(subjects);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET SINGLE SUBJECT
 */
export const getSubjectById = async (req: Request, res: Response) => {
  try {
    const subject = await SubjectModel.findById(req.params.id);

    res.status(200).json(subject);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * UPDATE SUBJECT
 */
export const updateSubject = async (req: Request, res: Response) => {
  try {
    const subject = await SubjectModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(subject);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * DELETE SUBJECT
 */
export const deleteSubject = async (req: Request, res: Response) => {
  try {
    await SubjectModel.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Subject deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};