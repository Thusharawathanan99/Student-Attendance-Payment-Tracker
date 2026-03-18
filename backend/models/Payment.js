import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    month: { type: String, required: true }, // format: "2025-06"
    amount: { type: Number, required: true },
    paidDate: { type: Date, default: Date.now },
    status: { type: String, enum: ["Paid", "Unpaid"], default: "Unpaid" },
  },
  { timestamps: true }
);

paymentSchema.index({ month: 1 });

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
