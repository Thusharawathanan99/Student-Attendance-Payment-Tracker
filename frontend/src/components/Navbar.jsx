import { Bell, Plus, Search } from "lucide-react";

export default function Navbar({ title, actionLabel = "Add New", onAction }) {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <p className="text-gray-400">Welcome back, here's what's happening today.</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-fuchsia-500/50 w-64"
          />
        </div>
        <div className="relative">
          <span className="absolute top-0 right-0 w-2 h-2 bg-fuchsia-500 rounded-full border-2 border-[#0d0d1a]"></span>
          <button className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
            <Bell className="w-5 h-5 text-gray-300" />
          </button>
        </div>
        {typeof onAction === "function" ? (
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-2 px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold rounded-xl shadow-lg shadow-fuchsia-500/20 transition-all"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">{actionLabel}</span>
          </button>
        ) : null}
      </div>
    </header>
  );
}
