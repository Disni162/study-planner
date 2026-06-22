import express from "express";
import { authenticate } from "../middleware/auth";
import { getAnalytics } from "../controllers/analyticsController";

const router = express.Router();

router.get(
  "/",
  authenticate,
  getAnalytics
);

export default router;