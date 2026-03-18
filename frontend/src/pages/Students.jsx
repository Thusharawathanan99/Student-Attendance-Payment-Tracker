import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/students");
      setStudents(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return students;
    return students.filter((s) =>
      [s.name, s.email].some((v) => String(v || "").toLowerCase().includes(term))
    );
  }, [students, search]);

  const openAdd = () => {
    setEditId(null);
    setForm({ name: "", email: "", phone: "", address: "" });
    setShowModal(true);
  };

  const openEdit = (s) => {
    setEditId(s._id);
    setForm({ name: s.name, email: s.email, phone: s.phone, address: s.address || "" });
    setShowModal(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/students/${editId}`, form);
        toast.success("Student updated");
      } else {
        await api.post("/students", form);
        toast.success("Student added");
      }
      setShowModal(false);
      await fetchStudents();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Operation failed");
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await api.delete(`/students/${id}`);
      toast.success("Student deleted");
      await fetchStudents();
    } catch {
      toast.error("Failed to delete student");
    }
  };

  return (
    <div className="flex-1 p-8">
      <Navbar title="Students" actionLabel="Add Student" onAction={openAdd} />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-fuchsia-600 px-4 py-2 text-sm font-bold text-white hover:bg-fuchsia-700 shadow-lg shadow-fuchsia-500/20 transition-all"
        >
          <FiPlus /> Add Student
        </button>
      </div>

      <div className="mb-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 shadow-2xl">
        <FiSearch className="text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email"
          className="w-full bg-transparent text-sm outline-none text-white placeholder-gray-500"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 shadow-2xl">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {filtered.map((s) => (
              <tr key={s._id} className="hover:bg-white/5">
                <td className="px-4 py-3 font-medium text-white">
                  <Link to={`/students/${s._id}`} className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline">
                    {s.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-300">{s.email}</td>
                <td className="px-4 py-3 text-gray-300">{s.phone}</td>
                <td className="px-4 py-3 text-gray-300">
                  {new Date(s.joinedDate).toLocaleDateString(undefined, {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => openEdit(s)}
                    className="mr-2 inline-flex items-center rounded-lg border border-white/10 px-2 py-1 text-sm text-gray-300 hover:bg-white/5"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    onClick={() => onDelete(s._id)}
                    className="inline-flex items-center rounded-lg border border-white/10 px-2 py-1 text-sm text-rose-300 hover:bg-rose-500/10"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
            {!loading && filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-gray-400">
                  No students found.
                </td>
              </tr>
            ) : null}
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-10">
                  <div className="flex items-center justify-center gap-3 text-sm text-gray-400">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/10 border-t-fuchsia-500" />
                    Loading students...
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
                <h3 className="text-lg font-semibold text-white">
                  {editId ? "Edit Student" : "Add Student"}
                </h3>
                <p className="text-sm text-gray-400">Fill in student details.</p>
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
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500/50"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500/50"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Phone</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1 w-full h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500/50"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Address</label>
                <textarea
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500/50"
                  rows={3}
                />
              </div>

              <button className="w-full h-11 rounded-xl bg-fuchsia-600 px-4 text-sm font-bold text-white hover:bg-fuchsia-700 shadow-lg shadow-fuchsia-500/20">
                {editId ? "Update" : "Add"}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
