// // src/pages/Home.jsx
// import React from "react";
// import { Link } from "react-router-dom";

// const Home = () => {
//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center px-6">
      
//       {/* Hero Section */}
//       <h1 className="text-5xl font-bold text-blue-600 mb-4">
//         Welcome to Aiscribe
//       </h1>
//       <p className="text-lg text-gray-700 max-w-2xl mb-6">
//         Aiscribe is an AI-powered Smart Assessment Portal. 
//         Teachers can create tests, students can take them with anti-cheating 
//         measures, and admins manage everything seamlessly.
//       </p>

//       {/* Buttons */}
//       <div className="flex gap-4">
//         <Link
//           to="/login"
//           className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//         >
//           Get Started
//         </Link>
//         <Link
//           to="/about"
//           className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
//         >
//           Learn More
//         </Link>
//       </div>

//       {/* Features Section */}
//       <div className="grid md:grid-cols-3 gap-6 mt-12 w-full max-w-5xl">
//         <div className="bg-white p-6 shadow rounded-lg">
//           <h3 className="text-xl font-semibold mb-2">For Admins</h3>
//           <p className="text-gray-600">
//             Manage users, roles, and monitor system activity.
//           </p>
//         </div>
//         <div className="bg-white p-6 shadow rounded-lg">
//           <h3 className="text-xl font-semibold mb-2">For Teachers</h3>
//           <p className="text-gray-600">
//             Create AI-generated tests, track results, and view leaderboards.
//           </p>
//         </div>
//         <div className="bg-white p-6 shadow rounded-lg">
//           <h3 className="text-xl font-semibold mb-2">For Students</h3>
//           <p className="text-gray-600">
//             Take tests with built-in proctoring & anti-cheating features.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;
