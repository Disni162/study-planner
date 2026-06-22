import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db";

import authRouter from "./routers/authRouter";
import subjectRoutes from "./routers/subjectRouter";
import taskRouter from "./routers/taskRouter";
import aiRouter from "./routers/aiRouter";
import analyticsRoutes from "./routers/analyticsRoutes";
import adminRoutes from "./routers/adminroutes";
import adminSubjectRoutes from "./routers/adminSubjectRoutes";
import noteRoutes from "./routers/noteRoutes";
import aiRoutes from "./routers/geminiAiRoutes";




dotenv.config();

console.log(
  "GOOGLE_API_KEY:",
  process.env.GOOGLE_API_KEY
);

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

/* ROUTES */
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/subjects", subjectRoutes);
app.use("/api/v1/tasks", taskRouter);
app.use("/api/v1/analytics", analyticsRoutes);
app.use("/api/v1/ai", aiRouter);

/* ADMIN ROUTES */
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/admin", adminSubjectRoutes);
app.use(
"/api/v1/notes",
noteRoutes
);
app.use("/api/v1/ai", aiRoutes);




app.get("/", (req, res) => {
  res.send("Smart Study Planner API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});