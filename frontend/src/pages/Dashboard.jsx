import { useEffect, useMemo, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { FiUsers, FiCheckCircle, FiDollarSign, FiAlertCircle } from "react-icons/fi";
import api from "../api/axios.js";
import StatCard from "../components/StatCard.jsx";
import Navbar from "../components/Navbar.jsx";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

function toYmd(date) {
  return date.toISOString().slice(0, 10);
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState([]);
  const [monthlySummary, setMonthlySummary] = useState([]);
  const [paymentsThisMonth, setPaymentsThisMonth] = useState([]);
  const [weekAttendanceCounts, setWeekAttendanceCounts] = useState([]);

  const currentMonth = useMemo(() => new Date().toISOString().slice(0, 7), []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [studentsRes, todayRes, monthlyRes, paymentsRes] = await Promise.all([
          api.get("/students"),
          api.get("/attendance/today/all"),
          api.get("/payments/summary/monthly"),
          api.get(`/payments?month=${currentMonth}`),
        ]);

        setStudents(Array.isArray(studentsRes.data) ? studentsRes.data : []);
        setTodayAttendance(Array.isArray(todayRes.data) ? todayRes.data : []);
        setMonthlySummary(Array.isArray(monthlyRes.data) ? monthlyRes.data : []);
        setPaymentsThisMonth(Array.isArray(paymentsRes.data) ? paymentsRes.data : []);

        const days = Array.from({ length: 7 }, (_, i) => {
          const d = new Date();
          d.setDate(d.getDate() - (6 - i));
          return d;
        });

        const attendanceByDay = await Promise.all(
          days.map(async (d) => {
            const ymd = toYmd(d);
            const { data } = await api.get(`/attendance/today/all?date=${ymd}`);
            const present = (Array.isArray(data) ? data : []).filter((r) => r.status === "Present").length;
            return { label: d.toLocaleDateString(undefined, { weekday: "short" }), present };
          })
        );

        setWeekAttendanceCounts(attendanceByDay);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [currentMonth]);

  const totalStudents = students.length;
  const presentToday = todayAttendance.filter((r) => r.status === "Present").length;

  const thisMonthRow = monthlySummary.find((x) => x._id === currentMonth);
  const monthlyIncome = thisMonthRow?.totalAmount || 0;
  const unpaidCount = paymentsThisMonth.filter((p) => p.status === "Unpaid").length;

  const barData = {
    labels: weekAttendanceCounts.map((x) => x.label),
    datasets: [
      {
        label: "Present",
        data: weekAttendanceCounts.map((x) => x.present),
        backgroundColor: "rgba(191, 39, 211, 0.8)",
        borderRadius: 6,
      },
    ],
  };

  const pieData = {
    labels: ["Paid", "Unpaid"],
    datasets: [
      {
        data: [
          paymentsThisMonth.filter((p) => p.status === "Paid").length,
          paymentsThisMonth.filter((p) => p.status === "Unpaid").length,
        ],
        backgroundColor: ["#10b981", "#f59e0b"],
      },
    ],
  };

  if (loading) {
    return (
      <div className="flex-1 p-8">
        <Navbar title="Dashboard" />
        <div className="flex items-center gap-3 text-sm text-gray-400">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-fuchsia-500" />
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-8">
      <Navbar title="Dashboard" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Students" value={totalStudents} icon={FiUsers} />
        <StatCard title="Present Today" value={presentToday} icon={FiCheckCircle} />
        <StatCard title="Monthly Income" value={monthlyIncome.toLocaleString()} icon={FiDollarSign} />
        <StatCard title="Unpaid Count" value={unpaidCount} icon={FiAlertCircle} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="bg-white/5 border border-white/10 p-4 rounded-xl shadow-2xl">
          <div className="mb-2 text-sm font-semibold text-white">Weekly Attendance</div>
          <div className="h-64">
            <Bar
              data={barData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255,255,255,0.06)" } },
                  y: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255,255,255,0.06)" } },
                },
              }}
            />
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 p-4 rounded-xl shadow-2xl">
          <div className="mb-2 text-sm font-semibold text-white">Payment Status (This Month)</div>
          <div className="h-64">
            <Pie
              data={pieData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { labels: { color: "#d1d5db" } } },
              }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white/5 border border-white/10 rounded-xl shadow-2xl overflow-hidden">
        <div className="border-b border-white/10 px-4 py-3">
          <div className="text-sm font-semibold text-white">Recent Students</div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {(students.slice(0, 5) || []).map((s) => (
                <tr key={s._id} className="hover:bg-white/5">
                  <td className="px-4 py-3 text-white">{s.name}</td>
                  <td className="px-4 py-3 text-gray-300">{s.email}</td>
                  <td className="px-4 py-3 text-gray-300">{s.phone}</td>
                  <td className="px-4 py-3 text-gray-300">
                    {new Date(s.joinedDate).toLocaleDateString(undefined, {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
              {!loading && students.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-gray-400">
                    No students yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
