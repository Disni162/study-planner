import mongoose, { Document, Schema } from "mongoose";

export interface ISubject extends Document {
  title: string;
  description?: string;
  color: string;
  isActive: boolean;
  userId: mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const SubjectSchema = new Schema<ISubject>(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    color: {
      type: String,
      default: "#3498db",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "user_details",
    },
  },
  { timestamps: true }
);

export const SubjectModel = mongoose.model<ISubject>(
  "subjects",
  SubjectSchema
);