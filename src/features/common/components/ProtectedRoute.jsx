// import React from "react";
// import { Navigate } from "react-router-dom";
// import { useSelector } from "react-redux"; // or useContext if you are using Context API

// const ProtectedRoute = ({ children, allowedRoles }) => {
//   const auth = useSelector((state) => state.auth); 
//   // auth = { isAuthenticated: true/false, role: "admin"/"teacher"/"student" }

//   if (!auth.isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   if (allowedRoles && !allowedRoles.includes(auth.role)) {
//     // if role mismatch, block access
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;
// src/features/common/components/ProtectedRoute.jsx
// src/features/common/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user")); 
    // Expected shape: { email, role }
  } catch (error) {
    console.error("Error parsing user from localStorage:", error);
  }

  // If no user found → go to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If allowedRoles is provided & user role not included → block access
  if (allowedRoles?.length && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Access granted
  return children;
};

export default ProtectedRoute;
