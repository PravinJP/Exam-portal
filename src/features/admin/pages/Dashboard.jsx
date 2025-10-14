// src/features/admin/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    teachers: 0,
    students: 0,
    tests: 45, // keep dummy for now
    activeTests: 5, // keep dummy for now
  });

  // 👉 Function to update counts
  const updateCounts = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const teachers = users.filter((u) => u.role === "teacher").length;
    const students = users.filter((u) => u.role === "student").length;

    setStats((prev) => ({
      ...prev,
      teachers,
      students,
    }));
  };

  useEffect(() => {
    updateCounts(); // Run once on load

    // ✅ Listen for "usersUpdated" event
    window.addEventListener("usersUpdated", updateCounts);

    return () => window.removeEventListener("usersUpdated", updateCounts);
  }, []);

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/login");
          }}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-500">Teachers</p>
          <h2 className="text-2xl font-bold">{stats.teachers}</h2>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-500">Students</p>
          <h2 className="text-2xl font-bold">{stats.students}</h2>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-500">Tests</p>
          <h2 className="text-2xl font-bold">{stats.tests}</h2>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-500">Active Tests</p>
          <h2 className="text-2xl font-bold">{stats.activeTests}</h2>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => navigate("/admin/users")}
            className="px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-700"
          >
            Manage Users
          </button>
          <button
            onClick={() => navigate("/admin/create-teacher")}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Create Teacher
          </button>
          <button
            onClick={() => navigate("/admin/create-student")}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Create Student
          </button>
          <button
            onClick={() => navigate("/admin/settings")}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            System Settings
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <ul className="space-y-2 text-gray-600">
          <li>👤 New student registered: John Doe</li>
          <li>📘 New test created by Teacher A</li>
          <li>⚡ System update scheduled</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
