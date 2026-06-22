import express from "express";

import {
  generateNote,
  summarizeNote
} from "../controllers/geminiAiController";

const router = express.Router();


// Generate AI Study Note
router.post(
  "/generate-note",
  generateNote
);


// Generate AI Summary
router.post(
  "/summary",
  summarizeNote
);

export default router;