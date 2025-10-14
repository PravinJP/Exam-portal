// // src/features/common/pages/Login.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();

//   // Admin fields
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // Student/Teacher fields
//   const [id, setId] = useState("");
//   const [dept, setDept] = useState("");
//   const [userPassword, setUserPassword] = useState("");

//   const [error, setError] = useState("");
//   const [isUserLogin, setIsUserLogin] = useState(false); // false = admin, true = teacher/student

//   // 🔐 Handle Admin Login
//   const handleAdminLogin = (e) => {
//     e.preventDefault();
//     setError("");

//     const adminAccount = JSON.parse(localStorage.getItem("adminUser"));
//     if (
//       adminAccount &&
//       email === adminAccount.email &&
//       password === adminAccount.password
//     ) {
//       localStorage.setItem("user", JSON.stringify({
//         username: adminAccount.username,
//         email,
//         role: "admin"
//       }));
//       navigate("/admin/dashboard");
//     } else {
//       setError("Invalid admin credentials.");
//     }
//   };

//   // 🔐 Handle Teacher/Student Login
//   const handleUserLogin = (e) => {
//     e.preventDefault();
//     setError("");

//     if (!id || !dept || !userPassword) {
//       setError("All fields are required.");
//       return;
//     }

//     // Get all users created by admin (from localStorage)
//     const users = JSON.parse(localStorage.getItem("users")) || [];
//     const user = users.find(
//       u => u.id === id && u.dept === dept && u.password === userPassword
//     );

//     if (user) {
//       localStorage.setItem("user", JSON.stringify(user));
//       if (user.role === "teacher") {
//         navigate("/teacher/dashboard");
//       } else {
//         navigate("/student/dashboard");
//       }
//     } else {
//       setError("Invalid ID, department, or password.");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-indigo-800 to-purple-700">
//       <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
//         <div className="text-center mb-6">
//           <h2 className="text-3xl font-extrabold text-gray-800">
//             Welcome to <span className="text-blue-600">Aiscribe</span>
//           </h2>
//           <p className="text-gray-500 mt-2 text-sm">
//             {isUserLogin ? "Student / Teacher Login" : "Admin Login"}
//           </p>
//         </div>

//         {error && (
//           <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm text-center">
//             {error}
//           </div>
//         )}

//         {/* Toggle between Admin and User login */}
//         <div className="text-center mb-6">
//           <button
//             onClick={() => setIsUserLogin(!isUserLogin)}
//             className="text-blue-600 hover:underline text-sm font-medium"
//           >
//             {isUserLogin
//               ? "← Switch to Admin Login"
//               : "Login as Student / Teacher →"}
//           </button>
//         </div>

//         {/* Admin Login Form */}
//         {!isUserLogin && (
//           <form onSubmit={handleAdminLogin} className="space-y-5">
//             <input
//               type="email"
//               placeholder="Admin Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//             />
//             <input
//               type="password"
//               placeholder="Admin Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//             />
//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold shadow-md transition"
//             >
//               Admin Login
//             </button>
//           </form>
//         )}

//         {/* Student/Teacher Login Form */}
//         {isUserLogin && (
//           <form onSubmit={handleUserLogin} className="space-y-5">
//             <input
//               type="text"
//               placeholder="ID (e.g., teach01 or 23aiml001)"
//               value={id}
//               onChange={(e) => setId(e.target.value)}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//             />
//             <select
//               value={dept}
//               onChange={(e) => setDept(e.target.value)}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//             >
//               <option value="">Select Department</option>
//               <option value="AIML">AIML</option>
//               <option value="IT">IT</option>
//               <option value="CSE">CSE</option>
//             </select>
//             <input
//               type="password"
//               placeholder="Password"
//               value={userPassword}
//               onChange={(e) => setUserPassword(e.target.value)}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//             />
//             <button
//               type="submit"
//               className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold shadow-md transition"
//             >
//               Login as User
//             </button>
//           </form>
//         )}

//         {/* Test Info */}
//         <div className="mt-6 text-center text-sm text-gray-500">
//           <p className="mb-1">Test accounts:</p>
//           <p><b>Admin</b>: admin@aiscribe.com / 123456</p>
//           <p><b>Teacher</b>: teach01 / AIML / 123456</p>
//           <p><b>Student</b>: 23aiml001 / AIML / 123456</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;

// src/features/common/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  // Admin fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Student/Teacher fields
  const [id, setId] = useState("");
  const [dept, setDept] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const [error, setError] = useState("");
  const [isUserLogin, setIsUserLogin] = useState(false); // false = admin, true = teacher/student

  // 🔐 Handle Admin Login
  const handleAdminLogin = (e) => {
    e.preventDefault();
    setError("");

    // ✅ Use "adminAccount" (matches Signup.jsx)
    const adminAccount = JSON.parse(localStorage.getItem("adminAccount") || "null");
    if (
      adminAccount &&
      adminAccount.email === email &&
      adminAccount.password === password
    ) {
      localStorage.setItem("user", JSON.stringify({
        username: adminAccount.username,
        email,
        role: "admin"
      }));
      navigate("/admin/dashboard");
    } else {
      setError("Invalid admin credentials.");
    }
  };

  // 🔐 Handle Teacher/Student Login
  const handleUserLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!id || !dept || !userPassword) {
      setError("All fields are required.");
      return;
    }

    // Get all users created by admin
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      u => u.id === id && u.dept === dept && u.password === userPassword
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      if (user.role === "teacher") {
        navigate("/teacher/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    } else {
      setError("Invalid ID, department, or password.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-indigo-800 to-purple-700">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-gray-800">
            Welcome to <span className="text-blue-600">Aiscribe</span>
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            {isUserLogin ? "Student / Teacher Login" : "Admin Login"}
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <div className="text-center mb-6">
          <button
            onClick={() => setIsUserLogin(!isUserLogin)}
            className="text-blue-600 hover:underline text-sm font-medium"
          >
            {isUserLogin
              ? "← Switch to Admin Login"
              : "Login as Student / Teacher →"}
          </button>
        </div>

        {/* Admin Form */}
        {!isUserLogin && (
          <form onSubmit={handleAdminLogin} className="space-y-5">
            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            />
            <input
              type="password"
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold shadow-md transition"
            >
              Admin Login
            </button>
          </form>
        )}

        {/* Teacher/Student Form */}
        {isUserLogin && (
          <form onSubmit={handleUserLogin} className="space-y-5">
            <input
              type="text"
              placeholder="ID (e.g., teach01 or 23aiml001)"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            />
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            >
              <option value="">Select Department</option>
              <option value="AIML">AIML</option>
              <option value="IT">IT</option>
              <option value="CSE">CSE</option>
            </select>
            <input
              type="password"
              placeholder="Password"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold shadow-md transition"
            >
              Login as User
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-sm text-gray-500">
          <p className="mb-1">Test accounts:</p>
          <p><b>Admin</b>: admin@aiscribe.com / 123456</p>
          <p><b>Teacher</b>: teach01 / AIML / 123456</p>
          <p><b>Student</b>: 23aiml001 / AIML / 123456</p>
        </div>
      </div>
    </div>
  );
}

export default Login;