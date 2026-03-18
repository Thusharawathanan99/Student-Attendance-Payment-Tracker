import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import toast from "react-hot-toast";
import { BookOpen } from "lucide-react";
import { motion } from "motion/react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { username, password });
      localStorage.setItem("userInfo", JSON.stringify(data));
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0d1a] relative overflow-hidden">
      <div className="absolute -top-48 -right-48 w-[800px] h-[800px] bg-fuchsia-500/10 blur-[100px] rounded-full"></div>
      <div className="absolute -bottom-48 -left-48 w-[800px] h-[800px] bg-purple-500/10 blur-[100px] rounded-full"></div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md px-6 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-black/60 rounded-xl border border-fuchsia-500/30 p-4 shadow-[0_0_30px_rgba(191,39,211,0.2)]">
            <BookOpen className="text-fuchsia-500 w-10 h-10" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-[0.3em] text-white uppercase mb-2 drop-shadow-[0_0_10px_rgba(191,39,211,0.4)]">
            FUCHSIUS
          </h1>
          <p className="text-gray-400 uppercase text-xs tracking-widest">Institute Admin Access</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 ml-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500 transition-all"
                placeholder="admin"
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Password</label>
                <a href="#" className="text-[10px] uppercase font-bold text-fuchsia-500 hover:underline">
                  Recover?
                </a>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500 transition-all"
                placeholder="••••••••"
                required
              />
            </div>
            <div className="flex items-center space-x-2 px-1">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded border-gray-700 bg-transparent text-fuchsia-500 focus:ring-fuchsia-500"
              />
              <label htmlFor="remember" className="text-xs text-gray-400">
                Secure session access
              </label>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-fuchsia-600 to-fuchsia-700 text-white font-bold uppercase tracking-widest rounded-xl shadow-lg shadow-fuchsia-500/30 hover:shadow-fuchsia-500/50 hover:-translate-y-0.5 transition-all disabled:opacity-50"
            >
              {loading ? "Initializing..." : "Initialize Access"}
            </button>
          </form>
        </div>

        <footer className="mt-8 text-center">
          <p className="text-gray-500 text-xs">© 2024 Fuchsius Institute. All rights reserved.</p>
        </footer>
      </motion.div>
    </div>
  );
}
