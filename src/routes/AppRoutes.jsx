import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Common Pages
import Home from "../features/common/pages/Home";
import Login from "../features/common/pages/Login";
import Signup from "../features/common/pages/Signup";
import ProtectedRoute from "../features/common/components/ProtectedRoute";

// Layouts
import AdminLayout from "../layouts/AdminLayout";
import TeacherLayout from "../layouts/TeacherLayout";
import StudentLayout from "../layouts/StudentLayout";

// Admin Pages
import AdminDashboard from "../features/admin/pages/Dashboard";
import UserManagement from "../features/admin/pages/UserManagement";
import CreateTeacher from "../features/admin/pages/CreateTeacher";
import CreateStudent from "../features/admin/pages/CreateStudent";

// Teacher Pages
import TeacherDashboard from "../features/teacher/pages/Dashboard";
import CreateTest from "../features/teacher/pages/CreateTest";
import Leaderboard from "../features/teacher/pages/Leaderboard";

// Student Pages
import StudentDashboard from "../features/student/pages/Dashboard";
import AvailableTests from "../features/student/pages/AvailableTests";
import TakeTest from "../features/student/pages/TakeTest";
import SubmissionResult from "../features/student/pages/SubmissionResult";

function AppRoutes() {
  const existingAdmin = localStorage.getItem("isAdminCreated");

  return (
    <Router>
      <Routes>
        {/* 🌐 Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/signup"
          element={existingAdmin ? <Navigate to="/login" replace /> : <Signup />}
        />

        {/* 👑 Admin Protected Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="create-teacher" element={<CreateTeacher />} />
          <Route path="create-student" element={<CreateStudent />} />
          <Route
            path="settings"
            element={<div className="p-6 text-xl">⚙️ Admin Settings Coming Soon...</div>}
          />
        </Route>

        {/* 🧑‍🏫 Teacher Protected Routes */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="create-test" element={<CreateTest />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route
            path="settings"
            element={<div className="p-6 text-xl">⚙️ Teacher Settings Coming Soon...</div>}
          />
        </Route>

        {/* 🎓 Student Protected Routes */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="available-tests" element={<AvailableTests />} />
          <Route path="take-test" element={<TakeTest />} />
          <Route path="submissions" element={<SubmissionResult />} />
          <Route
            path="settings"
            element={<div className="p-6 text-xl">⚙️ Student Settings Coming Soon...</div>}
          />
        </Route>

        {/* 🚫 Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
