import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Sidebar from "./components/Sidebar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Students from "./pages/Students.jsx";
import StudentProfile from "./pages/StudentProfile.jsx";
import Attendance from "./pages/Attendance.jsx";
import Payments from "./pages/Payments.jsx";
import { Courses, Settings } from "./pages/Placeholders.jsx";

export default function App() {
  const shell = (content) => (
    <>
      <Sidebar />
      <main className="min-h-screen ml-64 w-[calc(100%-16rem)] max-w-full overflow-x-hidden">
        {content}
      </main>
    </>
  );

  return (
    <Router>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={shell(<Dashboard />)} />
            <Route path="/dashboard" element={shell(<Dashboard />)} />
            <Route path="/students" element={shell(<Students />)} />
            <Route path="/students/:id" element={shell(<StudentProfile />)} />
            <Route path="/attendance" element={shell(<Attendance />)} />
            <Route path="/payments" element={shell(<Payments />)} />
            <Route path="/courses" element={shell(<Courses />)} />
            <Route path="/settings" element={shell(<Settings />)} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
