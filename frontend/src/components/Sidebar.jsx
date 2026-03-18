import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  CreditCard,
  BookOpen,
  Settings,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Students", icon: Users, path: "/students" },
    { name: "Attendance", icon: CalendarCheck, path: "/attendance" },
    { name: "Payments", icon: CreditCard, path: "/payments" },
    { name: "Courses", icon: BookOpen, path: "/courses" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-[#0d0d1a] border-r border-fuchsia-500/20 flex flex-col fixed h-full z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#bf27d3] rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(191,39,211,0.5)]">
          <BookOpen className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-fuchsia-600">
            FUCHSIUS
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-fuchsia-400/60">Institute Portal</p>
        </div>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                isActive
                  ? "bg-fuchsia-500/10 text-fuchsia-500 border-l-4 border-fuchsia-500"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-fuchsia-500 to-purple-800 flex items-center justify-center font-bold text-white">
            AD
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">Admin User</p>
            <p className="text-xs text-gray-500 truncate">Administrator</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
