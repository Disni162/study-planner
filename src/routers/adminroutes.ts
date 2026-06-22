import express from "express";

import {
  getAllUsers,
  deleteUser,
  getDashboardStats,
   getReportData, 
} from "../controllers/admincontroller";

import { authenticate } from "../middleware/auth";

const router = express.Router();

/* DASHBOARD */
router.get(
  "/dashboard",
  authenticate,
  getDashboardStats
);

/* USERS */
router.get(
  "/users",
  authenticate,
  getAllUsers
);

router.delete(
  "/users/:id",
  authenticate,
  deleteUser
);
router.get(
  "/reports",
  authenticate,
  getReportData
);


export default router;