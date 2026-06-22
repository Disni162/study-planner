import { Router } from "express"
import {
  createUser,
  getMyDetails,
  login,
  updateProfileImage
} from "../controllers/authController";
import { authenticate } from "../middleware/auth"
import { requireRole } from "../middleware/role"
import { UserRole } from "../models/userModel"
import { upload } from "../middleware/upload";

const router = Router()

// PUBLIC
router.post("/register", createUser)
router.post("/login", login)

// PROTECTED
router.get("/me", authenticate, getMyDetails)

// ADMIN only
router.post("/admin/register", requireRole([UserRole.ADMIN]), () => {})

// ADMIN & MANAGER only
router.post(
  "/admin/register",
  authenticate,
  requireRole([UserRole.ADMIN]),
  () => {}
);
router.put(
  "/profile-image",
  authenticate,
  upload.single("image"),
  updateProfileImage
);

export default router
