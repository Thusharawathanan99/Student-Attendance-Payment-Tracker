import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(true);
  const [statusByStudent, setStatusByStudent] = useState({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const [{ data: studentsData }, { data: attendanceData }] = await Promise.all([
        api.get("/students"),
        api.get(`/attendance/today/all?date=${date}`),
      ]);

      const list = Array.isArray(studentsData) ? studentsData : [];
      setStudents(list);

      const map = {};
      (Array.isArray(attendanceData) ? attendanceData : []).forEach((r) => {
        const id = r.studentId?._id || r.studentId;
        map[id] = r.status;
      });
      setStatusByStudent(map);
    } catch {
      toast.error("Failed to fetch attendance");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [date]);

  const rows = useMemo(() => students, [students]);

  const setStatus = (id, status) => {
    setStatusByStudent((prev) => ({ ...prev, [id]: status }));
  };

  const onSubmit = async () => {
    const records = Object.entries(statusByStudent).map(([studentId, status]) => ({
      studentId,
      status,
      date,
    }));

    if (records.length === 0) {
      toast.error("No attendance marked");
      return;
    }

    try {
      await Promise.all(records.map((r) => api.post("/attendance", r)));
      toast.success("Attendance saved");
    } catch {
      toast.error("Failed to save attendance");
    }
  };

  return (
    <div className="flex-1 p-8">
      <Navbar title="Attendance" />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50"
          />
          <button
            onClick={onSubmit}
            className="h-11 rounded-xl bg-fuchsia-600 px-4 text-sm font-bold text-white hover:bg-fuchsia-700 shadow-lg shadow-fuchsia-500/20"
          >
            Submit
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 shadow-2xl">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
            <tr>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((s) => (
              <tr key={s._id} className="hover:bg-white/5">
                <td className="px-4 py-3 font-medium text-white">{s.name}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setStatus(s._id, "Present")}
                      className={
                        statusByStudent[s._id] === "Present"
                          ? "rounded-xl bg-emerald-500/20 border border-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-200"
                          : "rounded-xl border border-white/10 px-3 py-1 text-xs font-bold text-gray-300 hover:bg-white/5"
                      }
                    >
                      Present
                    </button>
                    <button
                      onClick={() => setStatus(s._id, "Absent")}
                      className={
                        statusByStudent[s._id] === "Absent"
                          ? "rounded-xl bg-rose-500/20 border border-rose-500/20 px-3 py-1 text-xs font-bold text-rose-200"
                          : "rounded-xl border border-white/10 px-3 py-1 text-xs font-bold text-gray-300 hover:bg-white/5"
                      }
                    >
                      Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && rows.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-4 py-10 text-center text-gray-400">
                  No students found.
                </td>
              </tr>
            ) : null}
            {loading ? (
              <tr>
                <td colSpan={2} className="px-4 py-10">
                  <div className="flex items-center justify-center gap-3 text-sm text-gray-400">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-fuchsia-500" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
