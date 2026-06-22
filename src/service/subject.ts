import { SubjectModel } from "../models/subjectModel";

/**
 * CREATE SUBJECT
 */
export const saveSubject = async (subject: any) => {
  const { title, description, color, userId } = subject;

  try {
    const exSubject = await SubjectModel.findOne({ title, userId });

    if (exSubject) {
      throw new Error("Subject already exists");
    }

    const newSubject = new SubjectModel({
      title,
      description,
      color,
      userId,
    });

    return await newSubject.save();
  } catch (error: any) {
    throw new Error(error.message);
  }
};

/**
 * GET ALL SUBJECTS
 */
export const getAllSubjects = async () => {
  try {
    return await SubjectModel.find();
  } catch (error: any) {
    throw new Error(error.message);
  }
};

/**
 * GET BY ID
 */
export const getSubjectById = async (id: string) => {
  try {
    return await SubjectModel.findById(id);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

/**
 * UPDATE SUBJECT
 */
export const updateSubject = async (id: string, data: any) => {
  try {
    return await SubjectModel.findByIdAndUpdate(id, data, {
      new: true,
    });
  } catch (error: any) {
    throw new Error(error.message);
  }
};

/**
 * DELETE SUBJECT
 */
export const deleteSubject = async (id: string) => {
  try {
    await SubjectModel.findByIdAndDelete(id);
    return { message: "Subject deleted successfully" };
  } catch (error: any) {
    throw new Error(error.message);
  }
};