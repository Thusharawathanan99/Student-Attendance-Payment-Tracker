import Attendance from "../models/Attendance.js";

function startEndOfDay(dateInput) {
  const date = new Date(dateInput);
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

// POST /api/attendance
export async function markAttendance(req, res) {
  try {
    const { studentId, date, status } = req.body;

    if (!studentId || !date || !status) {
      return res.status(400).json({ message: "studentId, date, and status are required" });
    }

    if (!["Present", "Absent"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const { start, end } = startEndOfDay(date);

    let attendance = await Attendance.findOne({
      studentId,
      date: { $gte: start, $lte: end },
    });

    if (attendance) {
      attendance.status = status;
      await attendance.save();
      attendance = await attendance.populate("studentId", "name");
      return res.status(200).json(attendance);
    }

    attendance = await Attendance.create({ studentId, date, status });
    attendance = await attendance.populate("studentId", "name");
    return res.status(201).json(attendance);
  } catch (error) {
    return res.status(500).json({ message: "Server error marking attendance" });
  }
}

// GET /api/attendance/:studentId
export async function getAttendanceByStudent(req, res) {
  try {
    const attendance = await Attendance.find({ studentId: req.params.studentId })
      .populate("studentId", "name")
      .sort({ date: -1 });
    return res.status(200).json(attendance);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching attendance" });
  }
}

// GET /api/attendance/today/all
export async function getTodayAttendance(req, res) {
  try {
    const dateStr = req.query.date;
    const date = dateStr ? new Date(dateStr) : new Date();
    const { start, end } = startEndOfDay(date);

    const attendance = await Attendance.find({
      date: { $gte: start, $lte: end },
    }).populate("studentId", "name");

    return res.status(200).json(attendance);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching daily attendance" });
  }
}
