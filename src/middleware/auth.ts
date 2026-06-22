import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

/* Extend Request type */
export interface AuthRequest extends Request {
  user?: {
  sub: string;
  roles: string[];
  email?: string;
};
}

const JWT_SECRET = process.env.JWT_SECRET;

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!JWT_SECRET) {
      return res.status(500).json({ message: "JWT secret not configured" });
    }

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Token not found" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;

    req.user = {
      sub: decoded.sub,
      roles: decoded.roles || [],
      email: decoded.email
    };

    next();
  } catch (err: any) {
    console.log("JWT ERROR:", err.message);

    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired",
        code: "TOKEN_EXPIRED",
      });
    }

    return res.status(401).json({
      message: "Invalid token",
    });
  }
};