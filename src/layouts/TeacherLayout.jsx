import { NavLink, Outlet, useNavigate } from "react-router-dom";

function TeacherLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-gray-700 to-gray-600 text-white flex flex-col">
        <div className="px-6 py-4 text-xl font-bold border-b border-gray-500">
          Teacher Panel
        </div>
        <nav className="flex-1 px-4 py-6 space-y-3">
          <NavLink
            to="/teacher/dashboard"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md transition ${
                isActive ? "bg-gray-900" : "hover:bg-gray-500"
              }`
            }
          >
            📊 Dashboard
          </NavLink>

          <NavLink
            to="/teacher/create-test"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md transition ${
                isActive ? "bg-gray-900" : "hover:bg-gray-500"
              }`
            }
          >
            ✍️ Create Test
          </NavLink>

          <NavLink
            to="/teacher/leaderboard"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md transition ${
                isActive ? "bg-gray-900" : "hover:bg-gray-500"
              }`
            }
          >
            🏆 Leaderboard
          </NavLink>

          <NavLink
            to="/teacher/settings"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md transition ${
                isActive ? "bg-gray-900" : "hover:bg-gray-500"
              }`
            }
          >
            ⚙️ Teacher Settings
          </NavLink>
        </nav>

        <button
          onClick={handleLogout}
          className="m-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
        >
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold text-gray-700">
            Welcome, Teacher
          </h1>
          <span className="text-lg font-semibold text-indigo-700">
            AI Scribe
          </span>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet /> {/* 👈 Child routes will load here */}
        </main>
      </div>
    </div>
  );
}

export default TeacherLayout;
