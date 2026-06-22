import express from "express";
import { generateStudyPlan } from "../controllers/aiController";
import { authenticate } from "../middleware/auth";

const router = express.Router();

router.post(
  "/generate-plan",
  authenticate,
  generateStudyPlan
);

export default router;