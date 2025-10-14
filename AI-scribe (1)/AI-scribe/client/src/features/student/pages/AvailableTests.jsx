// src/features/student/pages/AvailableTests.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AvailableTests = () => {
  const [test, setTest] = useState(null); // ✅ single test, not array
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("studentQuestions");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Only show if it's a valid test object
        if (parsed && parsed.questions && Array.isArray(parsed.questions)) {
          setTest(parsed);
        }
      } catch (e) {
        console.error("Invalid test data in localStorage", e);
      }
    }
  }, []);

  return (
    <div className="p-8 bg-gradient-to-br from-indigo-50 to-purple-100 min-h-screen">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">🧠 Available Coding Tests</h1>

      {test ? (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-6 border border-purple-200 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-purple-700">{test.title}</h2>
            <p className="text-gray-600 mt-2">{test.description}</p>
            <p className="text-sm text-gray-500 mt-2">
              📅 {new Date(test.createdAt).toLocaleDateString()}
            </p>
            <p className="text-sm text-indigo-600 mt-2">
              📝 {test.questions.length} questions
            </p>
            <button
              onClick={() => navigate("/student/take-test")}
              className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
            >
              Start Test 💻
            </button>
          </div>
        </div>
      ) : (
        <p className="text-gray-600 text-lg mt-10 text-center">
          No tests available right now. Please check back later! 🚀
        </p>
      )}
    </div>
  );
};

export default AvailableTests;