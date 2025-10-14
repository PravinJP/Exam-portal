
// src/features/admin/pages/UserManagement.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function UserManagement() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]); // Start empty
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ id: "", name: "", role: "", email: "", dept: "" });

  // 🔁 Load users from localStorage
  const loadUsers = () => {
    const stored = localStorage.getItem("users");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Ensure each user has an `id` field for table key
        const usersWithId = parsed.map((user, index) => ({
          ...user,
          // If user doesn't have an `id`, use index (fallback)
          id: user.id || `user-${Date.now()}-${index}`,
        }));
        setUsers(usersWithId);
      } catch (e) {
        console.error("Failed to parse users", e);
        setUsers([]);
      }
    } else {
      setUsers([]);
    }
  };

  // 🔄 Load on mount + listen for updates
  useEffect(() => {
    loadUsers(); // Initial load

    // Listen for real-time updates from Create forms
    window.addEventListener("usersUpdated", loadUsers);

    return () => {
      window.removeEventListener("usersUpdated", loadUsers);
    };
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const updated = users.filter((user) => user.id !== id);
      localStorage.setItem("users", JSON.stringify(updated));
      setUsers(updated);
      // Optional: dispatch event so Dashboard updates too
      window.dispatchEvent(new Event("usersUpdated"));
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData(user);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    const updated = users.map((u) =>
      u.id === editingUser.id ? { ...u, ...formData } : u
    );
    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);
    setEditingUser(null);
    window.dispatchEvent(new Event("usersUpdated")); // notify others
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">👥 Manage Users</h1>
        <div className="space-x-3">
          <button
            onClick={() => navigate("/admin/create-teacher")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            ➕ Create Teacher
          </button>
          <button
            onClick={() => navigate("/admin/create-student")}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            ➕ Create Student
          </button>
        </div>
      </div>

      {/* User Table */}
      <div className="backdrop-blur-md bg-white/80 shadow-2xl rounded-xl border border-gray-200 p-4">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-gradient-to-r from-blue-100 to-green-100">
              <tr>
                <th className="p-3 border text-gray-700">ID</th>
                <th className="p-3 border text-gray-700">Department</th>
                <th className="p-3 border text-gray-700">Role</th>
                <th className="p-3 border text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id} className="text-center hover:bg-gray-50 transition">
                    <td className="p-3 border font-mono">{user.id}</td>
                    <td className="p-3 border">{user.dept || "—"} </td>
                    <td className="p-3 border">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        user.role === "teacher" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"
                      }`}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    <td className="p-3 border space-x-2">
                      <button
                        onClick={() => handleEdit(user)}
                        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 shadow-sm text-sm"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 shadow-sm text-sm"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-4 text-gray-500 text-center">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <div className="space-y-3">
              <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="ID"
                readOnly
              />
              <select
                name="dept"
                value={formData.dept}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              >
                <option value="">Select Department</option>
                <option value="AIML">AIML</option>
                <option value="IT">IT</option>
                <option value="CSE">CSE</option>
              </select>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              >
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
              </select>
            </div>
            <div className="mt-4 flex justify-end space-x-2">
              <button
                onClick={() => setEditingUser(null)}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;