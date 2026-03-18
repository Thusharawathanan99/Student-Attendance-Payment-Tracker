import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiPlus, FiX } from "react-icons/fi";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [monthFilter, setMonthFilter] = useState(new Date().toISOString().slice(0, 7));
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    studentId: "",
    month: new Date().toISOString().slice(0, 7),
    amount: "",
    status: "Paid",
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [{ data: paymentsData }, { data: studentsData }] = await Promise.all([
        api.get(`/payments?month=${encodeURIComponent(monthFilter)}`),
        api.get("/students"),
      ]);
      setPayments(Array.isArray(paymentsData) ? paymentsData : []);
      setStudents(Array.isArray(studentsData) ? studentsData : []);
    } catch {
      toast.error("Failed to fetch payments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [monthFilter]);

  const tableRows = useMemo(() => payments, [payments]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/payments", {
        ...form,
        amount: Number(form.amount),
      });
      toast.success("Payment recorded");
      setShowModal(false);
      setForm({ studentId: "", month: new Date().toISOString().slice(0, 7), amount: "", status: "Paid" });
      fetchData();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to record payment");
    }
  };

  const formatMonth = (month) => {
    if (!month) return "";
    const d = new Date(`${month}-01T00:00:00`);
    if (Number.isNaN(d.getTime())) return month;
    return d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  };

  return (
    <div className="flex-1 p-8">
      <Navbar title="Payments" actionLabel="Add Payment" onAction={() => setShowModal(true)} />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <input
            type="month"
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50"
          />
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 h-11 rounded-xl bg-fuchsia-600 px-4 text-sm font-bold text-white hover:bg-fuchsia-700 shadow-lg shadow-fuchsia-500/20"
          >
            <FiPlus /> Add Payment
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 shadow-2xl">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
            <tr>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Month</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Paid Date</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {tableRows.map((p) => (
              <tr key={p._id} className="hover:bg-white/5">
                <td className="px-4 py-3 font-medium text-white">{p.studentId?.name || ""}</td>
                <td className="px-4 py-3 text-gray-300">{formatMonth(p.month)}</td>
                <td className="px-4 py-3 text-white">{Number(p.amount).toLocaleString()}</td>
                <td className="px-4 py-3 text-gray-300">
                  {new Date(p.paidDate).toLocaleDateString(undefined, {
                    weekday: "short",
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      p.status === "Paid"
                        ? "inline-flex rounded-full bg-emerald-500/20 border border-emerald-500/20 px-2 py-1 text-xs font-bold text-emerald-200"
                        : "inline-flex rounded-full bg-amber-500/20 border border-amber-500/20 px-2 py-1 text-xs font-bold text-amber-200"
                    }
                  >
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
            {!loading && tableRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-gray-400">
                  No payments for this month.
                </td>
              </tr>
            ) : null}
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-10">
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

      {showModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md glass-panel rounded-xl p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Add Payment</h3>
                <p className="text-sm text-gray-400">Select student and month.</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-xl p-2 text-gray-300 hover:bg-white/5"
              >
                <FiX />
              </button>
            </div>

            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Student</label>
                <select
                  value={form.studentId}
                  onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                  className="mt-1 w-full h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50"
                  required
                >
                  <option value="">Select student</option>
                  {students.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Month</label>
                  <input
                    type="month"
                    value={form.month}
                    onChange={(e) => setForm({ ...form, month: e.target.value })}
                    className="mt-1 w-full h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Amount</label>
                  <input
                    type="number"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    className="mt-1 w-full h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50"
                    required
                    min={0}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="mt-1 w-full h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50"
                >
                  <option value="Paid">Paid</option>
                  <option value="Unpaid">Unpaid</option>
                </select>
              </div>
              <button className="w-full h-11 rounded-xl bg-fuchsia-600 px-4 text-sm font-bold text-white hover:bg-fuchsia-700 shadow-lg shadow-fuchsia-500/20">
                Save
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
