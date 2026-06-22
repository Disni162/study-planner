import { NextFunction, Request, Response } from "express"
import { UserRole } from "../models/userModel"
import { AuthRequest } from "./auth"

// Middleware to restrict route access based on user roles.
export const requireRole = (roles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userRoles = req.user.roles || [];

    const hasRole = roles.some(role =>
      userRoles.includes(role)
    );

    if (!hasRole) {
      return res.status(403).json({ message: "Access Denied" });
    }

    next();
  };
};

