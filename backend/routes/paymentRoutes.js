import express from "express";
import {
  addPayment,
  getPaymentsByStudent,
  getMonthlySummary,
  getAllPayments,
} from "../controllers/paymentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, addPayment).get(protect, getAllPayments);
router.route("/summary/monthly").get(protect, getMonthlySummary);
router.route("/:studentId").get(protect, getPaymentsByStudent);

export default router;
