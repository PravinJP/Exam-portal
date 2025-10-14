// import React from "react";
// import { NavLink, Outlet, useNavigate } from "react-router-dom";

// const StudentLayout = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   const user = JSON.parse(localStorage.getItem("user"));

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <aside className="w-64 bg-gradient-to-b from-indigo-500 to-purple-600 text-white p-6 flex flex-col justify-between shadow-lg">
//         <div>
//           <h2 className="text-2xl font-bold mb-8">🎓 Smart Exam Portal</h2>
//           <nav className="space-y-3">
//             <NavLink
//               to="/student/dashboard"
//               className={({ isActive }) =>
//                 `block p-2 rounded-md transition ${
//                   isActive ? "bg-indigo-700" : "hover:bg-indigo-500"
//                 }`
//               }
//             >
//               🏠 Dashboard
//             </NavLink>

//             <NavLink
//               to="/student/available-tests"
//               className={({ isActive }) =>
//                 `block p-2 rounded-md transition ${
//                   isActive ? "bg-indigo-700" : "hover:bg-indigo-500"
//                 }`
//               }
//             >
//               🧠 Available Tests
//             </NavLink>

//             <NavLink
//               to="/student/take-test"
//               className={({ isActive }) =>
//                 `block p-2 rounded-md transition ${
//                   isActive ? "bg-indigo-700" : "hover:bg-indigo-500"
//                 }`
//               }
//             >
//               💻 Take Test
//             </NavLink>

//             <NavLink
//               to="/student/submissions"
//               className={({ isActive }) =>
//                 `block p-2 rounded-md transition ${
//                   isActive ? "bg-indigo-700" : "hover:bg-indigo-500"
//                 }`
//               }
//             >
//               📊 Submissions
//             </NavLink>

//             <NavLink
//               to="/student/leaderboard"
//               className={({ isActive }) =>
//                 `block p-2 rounded-md transition ${
//                   isActive ? "bg-indigo-700" : "hover:bg-indigo-500"
//                 }`
//               }
//             >
//               🏆 Leaderboard
//             </NavLink>
//           </nav>
//         </div>

//         {/* Footer */}
//         <div className="border-t border-purple-400 mt-6 pt-4 text-sm text-center text-purple-100">
//           {user && <p>👋 Logged in as {user.email}</p>}
//           <button
//             onClick={handleLogout}
//             className="mt-3 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-md transition"
//           >
//             🚪 Logout
//           </button>
//           <p className="text-xs mt-3">Smart Exam © 2025</p>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto bg-white">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default StudentLayout;


// import React from "react";
// import { NavLink, Outlet, useNavigate } from "react-router-dom";

// const StudentLayout = () => {
//   const navigate = useNavigate();

//   // ✅ Safe user parsing
//   const storedUser = localStorage.getItem("user");
//   let user = null;
//   try {
//     if (storedUser) {
//       user = JSON.parse(storedUser);
//     }
//   } catch (e) {
//     console.error("Failed to parse user from localStorage", e);
//     localStorage.removeItem("user"); // clean corrupted data
//     navigate("/login", { replace: true });
//     return null; // prevent render if invalid
//   }

//   // If no valid user, redirect
//   if (!user || !user.email || !user.role) {
//     localStorage.removeItem("user");
//     navigate("/login", { replace: true });
//     return null;
//   }

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <aside className="w-64 bg-gradient-to-b from-indigo-600 to-purple-700 text-white p-6 flex flex-col justify-between shadow-xl">
//         <div>
//           <h2 className="text-2xl font-bold mb-8">🎓 Smart Exam Portal</h2>
//           <nav className="space-y-3">
//             <NavLink to="/student/dashboard" /* ... */>🏠 Dashboard</NavLink>
//             <NavLink to="/student/availableTests" /* ... */>🧠 Available Tests</NavLink>
//             <NavLink to="/student/takeTest" /* ... */>💻 Take Test</NavLink>
//             <NavLink to="/student/submissionResult" /* ... */>📊 Submission Result</NavLink>
//           </nav>
//         </div>

//         <div className="border-t border-purple-400 mt-6 pt-4 text-sm text-center text-purple-100">
//           <p>👋 Logged in as {user.email}</p> {/* ✅ Now safe */}
//           <button onClick={handleLogout} /* ... */>🚪 Logout</button>
//           <p className="text-xs mt-3">Smart Exam © 2025</p>
//         </div>
//       </aside>

//       <main className="flex-1 bg-white p-8 overflow-y-auto">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default StudentLayout;

// src/layouts/StudentLayout.jsx
import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const StudentLayout = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    let parsed = null;

    try {
      if (stored) {
        parsed = JSON.parse(stored);
      }
    } catch (e) {
      console.error("Invalid user data in localStorage", e);
    }

    // Validate user
    if (!parsed || parsed.role !== "student") {
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
      return;
    }

    setUser(parsed);
    setLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Show nothing or loader while validating
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-600">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* === STICKY SIDEBAR === */}
      <aside className="w-64 bg-gradient-to-b from-indigo-600 to-purple-700 text-white flex flex-col justify-between shadow-xl sticky top-0 h-screen">
        <div>
          <h2 className="text-2xl font-bold p-6 border-b border-white/20">🎓 Smart Exam</h2>
          <nav className="p-4 space-y-2">
            <NavLink
              to="/student/dashboard"
              className={({ isActive }) =>
                `flex items-center gap-3 w-full p-3 rounded-lg transition ${
                  isActive ? "bg-indigo-800 shadow-inner" : "hover:bg-indigo-500"
                }`
              }
            >
              🏠 Dashboard
            </NavLink>

            <NavLink
              to="/student/available-tests"
              className={({ isActive }) =>
                `flex items-center gap-3 w-full p-3 rounded-lg transition ${
                  isActive ? "bg-indigo-800 shadow-inner" : "hover:bg-indigo-500"
                }`
              }
            >
              🧠 Available Tests
            </NavLink>

            <NavLink
              to="/student/take-test"
              className={({ isActive }) =>
                `flex items-center gap-3 w-full p-3 rounded-lg transition ${
                  isActive ? "bg-indigo-800 shadow-inner" : "hover:bg-indigo-500"
                }`
              }
            >
              💻 Take Test
            </NavLink>

            <NavLink
              to="/student/submissions"
              className={({ isActive }) =>
                `flex items-center gap-3 w-full p-3 rounded-lg transition ${
                  isActive ? "bg-indigo-800 shadow-inner" : "hover:bg-indigo-500"
                }`
              }
            >
              📊 Submissions
            </NavLink>
          </nav>
        </div>

        <div className="p-4 border-t border-purple-400">
          <button
            onClick={handleLogout}
            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md transition shadow-md"
          >
            🚪 Logout
          </button>
          <p className="text-xs text-purple-200 mt-2 text-center">Smart Exam © 2025</p>
        </div>
      </aside>

      {/* === MAIN CONTENT === */}
      <div className="flex-1 flex flex-col">
        <header className="bg-gray-700 shadow-sm p-4 sticky top-0 z-10 flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">Learning & Test Dashboard</h1>
          <span className="text-xl font-bold text-indigo-700">AI Scribe, {user.name || user.email || ""} 🎓</span>
        </header>

        <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;