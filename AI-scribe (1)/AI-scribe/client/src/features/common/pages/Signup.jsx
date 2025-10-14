// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const [form, setForm] = useState({ username: "", email: "", password: "" });
//   const navigate = useNavigate();

//   useEffect(() => {
//     const adminCreated = localStorage.getItem("isAdminCreated");
//     if (adminCreated === "true") {
//       navigate("/login"); // redirect if admin already exists
//     }
//   }, [navigate]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // ✅ Mark that admin account is created
//     localStorage.setItem("isAdminCreated", "true");

//     // ✅ Save admin credentials with username
//     localStorage.setItem(
//       "adminUser",
//       JSON.stringify({ ...form, role: "admin" })
//     );

//     alert("Admin account created! Please log in.");
//     navigate("/login"); // redirect to login
//   };

//   // ✅ Block page if admin already signed up
//   if (localStorage.getItem("isAdminCreated") === "true") {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <h1 className="text-2xl font-bold text-red-600">
//           Admin already registered. Please login.
//         </h1>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
//         <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
//           Admin Signup
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* ✅ Username Field */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//     Username
//   </label>
//   <input
//     type="text"
//     name="username"
//     value={form.username}
//     onChange={handleChange}
//     required
//     className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//   />
//           </div>

//           {/* ✅ Email Field */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Email
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               required
//               className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//             />
//           </div>

//           {/* ✅ Password Field */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               required
//               className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
//           >
//             Create Admin Account
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


// src/features/common/pages/Signup.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("isAdminCreated") === "true") {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Save under "adminAccount" (matches Login.jsx)
    localStorage.setItem("adminAccount", JSON.stringify({ ...form, role: "admin" }));
    localStorage.setItem("isAdminCreated", "true");

    alert("✅ Admin account created! Please log in.");
    navigate("/login");
  };

  if (localStorage.getItem("isAdminCreated") === "true") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-2xl font-bold text-red-600">
          Admin already registered. Please login.
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Admin Signup
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
            Create Admin Account
          </button>
        </form>
      </div>
    </div>
  );
}