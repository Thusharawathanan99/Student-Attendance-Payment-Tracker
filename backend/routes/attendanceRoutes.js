import express from "express";
import {
  markAttendance,
  getAttendanceByStudent,
  getTodayAttendance,
} from "../controllers/attendanceController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, markAttendance);
router.route("/today/all").get(protect, getTodayAttendance);
router.route("/:studentId").get(protect, getAttendanceByStudent);

export default router;
