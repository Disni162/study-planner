import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth";

export const adminOnly = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const roles = req.user?.roles || [];

  if (
    !roles.includes("ADMIN") &&
    !roles.includes("admin")
  ) {
    return res.status(403).json({
      message: "Access denied",
    });
  }

  next();
};