import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import AttendanceTable from "../components/AttendanceTable.jsx";
import PaymentTable from "../components/PaymentTable.jsx";
import Navbar from "../components/Navbar.jsx";

function monthKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function StudentProfile() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [student, setStudent] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [studentRes, attendanceRes, paymentsRes] = await Promise.all([
          api.get(`/students/${id}`),
          api.get(`/attendance/${id}`),
          api.get(`/payments/${id}`),
        ]);
        setStudent(studentRes.data);
        setAttendance(Array.isArray(attendanceRes.data) ? attendanceRes.data : []);
        setPayments(Array.isArray(paymentsRes.data) ? paymentsRes.data : []);
      } catch {
        toast.error("Failed to load student profile");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const monthlyAttendance = useMemo(() => {
    const groups = new Map();
    attendance.forEach((r) => {
      const k = monthKey(r.date);
      const g = groups.get(k) || { month: k, present: 0, total: 0 };
      g.total += 1;
      if (r.status === "Present") g.present += 1;
      groups.set(k, g);
    });
    return Array.from(groups.values()).sort((a, b) => (a.month < b.month ? 1 : -1));
  }, [attendance]);

  if (loading) {
    return (
      <div className="flex-1 p-8">
        <Navbar title="Student" />
        <div className="flex items-center gap-3 text-sm text-gray-400">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-fuchsia-500" />
          Loading...
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="flex-1 p-8">
        <Navbar title="Student" />
        <div className="text-sm text-gray-400">Student not found.</div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-8">
      <Navbar title={student.name} />
      <div className="mb-4">
        <Link to="/students" className="text-sm font-bold text-fuchsia-400 hover:text-fuchsia-300 hover:underline">
          Back to Students
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="bg-white/5 border border-white/10 p-6 rounded-xl shadow-2xl">
          <div className="text-sm font-semibold text-white">Details</div>
          <div className="mt-3 space-y-3 text-sm">
            <div>
              <div className="text-xs text-gray-500">Email</div>
              <div className="text-gray-200">{student.email}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Phone</div>
              <div className="text-gray-200">{student.phone}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Joined</div>
              <div className="text-gray-200">
                {new Date(student.joinedDate).toLocaleDateString(undefined, {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </div>
            {student.address ? (
              <div>
                <div className="text-xs text-gray-500">Address</div>
                <div className="text-gray-200">{student.address}</div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="mb-2 text-sm font-semibold text-white">Attendance History</div>
            <AttendanceTable records={attendance} />
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold text-white">Monthly Attendance %</div>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 shadow-2xl">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
                  <tr>
                    <th className="px-4 py-3">Month</th>
                    <th className="px-4 py-3">Present</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Percentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {monthlyAttendance.map((m) => (
                    <tr key={m.month} className="hover:bg-white/5">
                      <td className="px-4 py-3 text-white">{m.month}</td>
                      <td className="px-4 py-3 text-gray-300">{m.present}</td>
                      <td className="px-4 py-3 text-gray-300">{m.total}</td>
                      <td className="px-4 py-3 text-white">
                        {m.total ? Math.round((m.present / m.total) * 100) : 0}%
                      </td>
                    </tr>
                  ))}
                  {monthlyAttendance.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-10 text-center text-gray-400">
                        No attendance data.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold text-white">Payment History</div>
            <PaymentTable records={payments} />
          </div>
        </div>
      </div>
    </div>
  );
}
