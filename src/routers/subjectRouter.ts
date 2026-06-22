import express from "express";
import {
  createSubject,
  getSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject,
} from "../controllers/subjectController";

import { authenticate } from "../middleware/auth";

const router = express.Router();

router.post("/", authenticate, createSubject);
router.get("/", authenticate, getSubjects);
router.get("/:id", authenticate, getSubjectById);
router.put("/:id", authenticate, updateSubject);
router.delete("/:id", authenticate, deleteSubject);

export default router;