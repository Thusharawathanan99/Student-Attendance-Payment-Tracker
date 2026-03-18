import Payment from "../models/Payment.js";

// POST /api/payments
export async function addPayment(req, res) {
  try {
    const { studentId, month, amount, status } = req.body;

    if (!studentId || !month || amount === undefined || amount === null) {
      return res.status(400).json({ message: "studentId, month, and amount are required" });
    }

    const payment = await Payment.create({
      studentId,
      month,
      amount,
      status: status ?? "Unpaid",
      paidDate: new Date(),
    });

    const populated = await payment.populate("studentId", "name");
    return res.status(201).json(populated);
  } catch (error) {
    return res.status(500).json({ message: "Server error adding payment" });
  }
}

// GET /api/payments/:studentId
export async function getPaymentsByStudent(req, res) {
  try {
    const payments = await Payment.find({ studentId: req.params.studentId })
      .populate("studentId", "name")
      .sort({ paidDate: -1 });
    return res.status(200).json(payments);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching payments" });
  }
}

// GET /api/payments/summary/monthly
export async function getMonthlySummary(req, res) {
  try {
    const summary = await Payment.aggregate([
      {
        $group: {
          _id: "$month",
          totalAmount: { $sum: "$amount" },
          paidCount: {
            $sum: { $cond: [{ $eq: ["$status", "Paid"] }, 1, 0] },
          },
          unpaidCount: {
            $sum: { $cond: [{ $eq: ["$status", "Unpaid"] }, 1, 0] },
          },
        },
      },
      { $sort: { _id: -1 } },
    ]);

    return res.status(200).json(summary);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching payment summary" });
  }
}

// GET /api/payments
export async function getAllPayments(req, res) {
  try {
    const { month } = req.query;
    const filter = {};
    if (month) filter.month = month;

    const payments = await Payment.find(filter)
      .populate("studentId", "name")
      .sort({ paidDate: -1 });

    return res.status(200).json(payments);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching payments" });
  }
}
