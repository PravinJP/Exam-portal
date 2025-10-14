import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [questions, setQuestions] = useState([]);

  // ✅ Function to load generated questions from localStorage
  const loadQuestions = () => {
    const stored = JSON.parse(localStorage.getItem("studentQuestions")) || [];
    setQuestions(stored);
  };

  // ✅ Auto update when localStorage changes or every few seconds
  // ✅ Auto update when localStorage changes or when test is sent
useEffect(() => {
  loadQuestions();

  // Listen for changes from OTHER tabs
  const handleStorageChange = (event) => {
    if (event.key === "studentQuestions") {
      loadQuestions();
    }
  };

  // Listen for changes from SAME tab (custom event)
  const handleTestSent = () => {
    loadQuestions();
  };

  // Add all listeners
  window.addEventListener("storage", handleStorageChange);
  window.addEventListener("testSent", handleTestSent);

  // Backup: poll every 2 seconds (optional but safe)
  const interval = setInterval(loadQuestions, 2000);

  // ✅ Cleanup: remove ALL listeners on unmount
  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener("testSent", handleTestSent); // 👈 critical fix
    clearInterval(interval);
  };
}, []);

  // Dummy stats
  const stats = [
    { label: "Total Candidates", value: 120, bgColor: "bg-blue-400" },
    { label: "Total Attended Tests", value: 85, bgColor: "bg-green-400" },
    { label: "Total Exams", value: 10, bgColor: "bg-purple-400" },
  ];

  // Dummy leaderboard
  const leaderboard = [
    { id: 1, name: "Alice Johnson", score: 95 },
    { id: 2, name: "Bob Smith", score: 90 },
    { id: 3, name: "Charlie Brown", score: 88 },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-b from-purple-100 to-indigo-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">Exam Analysis Board</h1>
        <span className="text-sm sm:text-base">Welcome, Teacher 👩‍🏫</span>
      </header>

      {/* Stats Section */}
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

      {/* ✅ Auto-updating Generated Questions Section */}
      {/* ✅ Show as ONE test card */}
{questions && questions.questions && questions.questions.length > 0 && (
  <div className="p-6">
    <h2 className="text-2xl font-bold mb-4 text-purple-700">
      ✍️ Latest Coding Test
    </h2>
    <div
      className="bg-white shadow-lg rounded-lg p-6 border border-purple-200 hover:shadow-xl cursor-pointer transition"
      onClick={() => alert("You can add a link to full test view if needed")}
    >
      <h3 className="text-xl font-bold text-purple-700">{questions.title}</h3>
      <p className="text-gray-600 mt-1">{questions.description}</p>
      <p className="text-sm text-gray-500 mt-2">
        📅 {new Date(questions.createdAt).toLocaleString()}
      </p>
      <div className="mt-3 flex items-center">
        <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
          {questions.questions.length} Questions
        </span>
      </div>
    </div>
  </div>
)}

      {/* Leaderboard Section */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4 text-indigo-700">🏆 Leaderboard</h2>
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
                  <td className="p-3 border text-indigo-600 font-semibold">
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

export default Dashboard;
