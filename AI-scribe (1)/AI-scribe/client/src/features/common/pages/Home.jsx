import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
  const navigate = useNavigate();
  const [isAdminCreated, setIsAdminCreated] = useState(false);
  const [adminUsername, setAdminUsername] = useState("");

  // ✅ Check once on load
  useEffect(() => {
    const flag = localStorage.getItem("isAdminCreated");
    if (flag === "true") {
      setIsAdminCreated(true);

      // ✅ Prefer currently logged-in user
      const loggedUser = JSON.parse(localStorage.getItem("user"));
      if (loggedUser && loggedUser.username) {
        setAdminUsername(loggedUser.username);
      } else {
        // ✅ Fallback to saved adminUser (correct key)
        const admin = JSON.parse(localStorage.getItem("adminUser"));
        if (admin && admin.username) {
          setAdminUsername(admin.username);
        }
      }
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
      <h1 className="text-5xl font-bold mb-6">
        {isAdminCreated && adminUsername
          ? `Welcome, ${adminUsername} 🎓`
          : "Welcome to Aiscribe 🎓"}
      </h1>

      <p className="text-lg mb-8 text-center max-w-lg">
        An AI-powered smart assessment platform for students, teachers, and admins.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/login")}
          className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-200 transition"
        >
          Get Started
        </button>

        <button
          onClick={() => navigate("/about")}
          className="px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-indigo-600 transition"
        >
          Learn More
        </button>

        {!isAdminCreated && (
          <button
            onClick={() => navigate("/signup")}
            className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-600 transition"
          >
            Signup
          </button>
        )}
      </div>

      {/* ✅ Show existing admin username if already created */}
      {isAdminCreated && adminUsername && (
        <p className="mt-6 text-lg font-medium text-yellow-300">
          👑 Admin already created:{" "}
          <span className="font-bold">{adminUsername}</span>
        </p>
      )}
    </div>
  );
}

export default Home;

