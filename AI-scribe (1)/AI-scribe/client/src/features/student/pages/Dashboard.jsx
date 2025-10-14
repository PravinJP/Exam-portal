import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ imported

const StudentDashboard = () => {
  const navigate = useNavigate(); // ✅ must call it!
  const [questions, setQuestions] = useState(null); // start with null

  const loadQuestions = () => {
    const stored = localStorage.getItem("studentQuestions");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Only accept if it's a valid test object
        if (parsed && parsed.questions && Array.isArray(parsed.questions)) {
          setQuestions(parsed);
          return;
        }
      } catch (e) {
        console.error("Invalid test data in localStorage", e);
      }
    }
    setQuestions(null); // fallback
  };

  useEffect(() => {
    loadQuestions();

    const handleStorageChange = (event) => {
      if (event.key === "studentQuestions") {
        loadQuestions();
      }
    };

    const handleTestSent = () => {
    loadQuestions();
  };

    window.addEventListener("storage", handleStorageChange);
  window.addEventListener("testSent", handleTestSent);
  const interval = setInterval(loadQuestions, 2000);

  // Cleanup: remove ALL listeners
  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener("testSent", handleTestSent); // ✅ now removed
    clearInterval(interval);
  };
}, []);

  // Dummy stats & leaderboard (unchanged)
  const stats = [
    { label: "Total Tests Taken", value: 8, bgColor: "bg-indigo-400" },
    { label: "Average Score", value: "87%", bgColor: "bg-green-400" },
    { label: "Rank in Class", value: 5, bgColor: "bg-purple-400" },
  ];

  const leaderboard = [
    { id: 1, name: "Alice Johnson", score: 95 },
    { id: 2, name: "Bob Smith", score: 90 },
    { id: 3, name: "You", score: 88 },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-b from-indigo-50 to-purple-100">
      {/* Header */}
      {/* <header className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">Learning & Test Dashboard</h1>
        <span>Welcome, Student 🎓</span>
      </header> */}

      {/* Stats */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`${stat.bgColor} text-white rounded-lg shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition`}
          >
            <p className="text-lg">{stat.label}</p>
            <h2 className="text-3xl font-bold mt-2">{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* ✅ Single Test Card */}
      {questions ? (
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4 text-indigo-700">
            💻 Latest Coding Test
          </h2>
          <div
            className="bg-white shadow-lg rounded-lg p-6 border border-indigo-200 hover:shadow-xl cursor-pointer transition transform hover:scale-[1.02]"
            onClick={() => navigate("/student/take-test")} // ✅ now works!
          >
            <h3 className="text-xl font-bold text-indigo-700">{questions.title}</h3>
            <p className="text-gray-600 mt-1">{questions.description}</p>
            <p className="text-sm text-gray-500 mt-2">
              📅 {new Date(questions.createdAt).toLocaleString()}
            </p>
            <div className="mt-3 flex items-center">
              <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
                {questions.questions.length} Questions
              </span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation(); // prevent double navigation
                navigate("/student/take-test");
              }}
              className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
            >
              Start Test 💻
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-10 text-lg">
          🧑‍💻 No tests available yet. Please wait for your teacher to publish.
        </div>
      )}

      {/* Leaderboard */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4 text-purple-700">🏆 Leaderboard</h2>
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border">Rank</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Score</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((student, idx) => (
                <tr key={student.id} className="text-center hover:bg-gray-50">
                  <td className="p-3 border font-semibold">{idx + 1}</td>
                  <td className="p-3 border">{student.name}</td>
                  <td className="p-3 border text-purple-600 font-semibold">
                    {student.score}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;