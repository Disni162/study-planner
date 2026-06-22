import mongoose, { Schema, Document } from "mongoose";

export interface ISubject extends Document {
  title: string;
  description?: string;
  color?: string;
  userId: mongoose.Types.ObjectId;
}

const subjectSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    color: String,

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<ISubject>(
  "Subject",
  subjectSchema
);