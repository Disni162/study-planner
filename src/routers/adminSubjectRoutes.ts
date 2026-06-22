import express from "express";

import {
  getAllUsers,
  deleteUser,
} from "../controllers/admincontroller";

import {
  getAllSubjects,
  deleteSubject,
} from "../controllers/subMangementController";

import { authenticate } from "../middleware/auth";
import { adminOnly } from "../middleware/admin";

const router = express.Router();


  //  USER MANAGEMENT


router.get(
  "/users",
  authenticate,
  adminOnly,
  getAllUsers
);

router.delete(
  "/users/:id",
  authenticate,
  adminOnly,
  deleteUser
);


  //  SUBJECT MANAGEMENT


router.get(
  "/subjects",
  authenticate,
  adminOnly,
  getAllSubjects
);

router.delete(
  "/subjects/:id",
  authenticate,
  adminOnly,
  deleteSubject
);

export default router;