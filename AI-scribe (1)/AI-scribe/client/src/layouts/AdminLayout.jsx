// src/layouts/AdminLayout.jsx
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-gray-700 to-gray-600 shadow-md flex flex-col">
        <div className="px-6 py-4 text-xl text-white font-bold border-b">
          Admin Panel
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md ${
                isActive
                  ? "bg-gray-500 text-white"
                  : "text-gray-100 hover:bg-gray-500"
              }`
            }
          >
            📊 Dashboard
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md ${
                isActive
                  ? "bg-gray-500 text-white"
                  : "text-gray-100 hover:bg-gray-500"
              }`
            }
          >
            👥 Manage Users
          </NavLink>

          {/* ✅ Two new links */}
          <NavLink
            to="/admin/create-teacher"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md ${
                isActive
                  ? "bg-gray-500 text-white"
                  : "text-gray-100 hover:bg-gray-500"
              }`
            }
          >
            👨‍🏫 Create Teacher
          </NavLink>

          <NavLink
            to="/admin/create-student"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md ${
                isActive
                  ? "bg-gray-500 text-white"
                  : "text-gray-100 hover:bg-gray-500"
              }`
            }
          >
            🎓 Create Student
          </NavLink>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md ${
                isActive
                  ? "bg-gray-500 text-white"
                  : "text-gray-100 hover:bg-gray-500"
              }`
            }
          >
            ⚙️ Settings
          </NavLink>
        </nav>

        <button
          onClick={handleLogout}
          className="m-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
        >
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="bg-gradient-to-r from-gray-700 to-indigo-900 shadow-md px-6 py-4 flex justify-between items-center text-white">

          <h1 className="text-lg font-semibold">Welcome, Admin</h1>
          <span className="text-lg font-bold text-white-100 ">AI Scribe</span>
        </header>

        {/* Page Content */}
        <main className="bg-blue-50 flex-1 p-6 overflow-y-auto">
          <Outlet /> {/* 👈 Child routes like Dashboard, Users, CreateTeacher, etc. */}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
 