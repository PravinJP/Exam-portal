// src/features/student/pages/TakeTest.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CodeEditor from "../components/CodeEditor";
import AntiCheatAlerts from "../components/AntiCheatAlerts";

const TakeTest = () => {
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true); // 👈 Add loading state

  
  useEffect(() => {
    const loadTest = () => {
      const stored = localStorage.getItem("studentQuestions");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && parsed.questions && Array.isArray(parsed.questions)) {
            setTest(parsed);
            setLoading(false);
            return;
          }
        } catch (e) {
          console.error("Invalid test data", e);
        }
      }

      // ❌ No valid test → redirect
      alert("No active test found. Please go to Available Tests.");
      navigate("/student/available-tests");
    };

    loadTest();
  }, [navigate]);

  // Simulate anti-cheat alerts
  useEffect(() => {
    if (!test) return;
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        setAlerts((prev) => [
          { type: "TAB_SWITCH", message: "Tab switch detected!", at: Date.now() },
          ...prev.slice(0, 4),
        ]);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [test]);

  const currentQuestion = test?.questions?.[currentQuestionIndex];

  const handleAnswerChange = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleMCQSelect = (optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < test.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    const submission = {
      testId: test.id,
      submittedAt: new Date().toISOString(),
      answers,
    };
    const submissions = JSON.parse(localStorage.getItem("studentSubmissions") || "[]");
    localStorage.setItem("studentSubmissions", JSON.stringify([...submissions, submission]));

    alert("✅ Test submitted successfully!");
    navigate("/student/submissions");
  };

  // 🟡 Show loader while checking
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-indigo-600">Loading your test...</p>
      </div>
    );
  }

  // 🔴 Should never reach here if no test (redirect happens above)
  if (!test || !currentQuestion) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <header className="bg-white shadow-sm rounded-lg p-4 mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-700">{test.title}</h1>
        <div className="text-gray-600">
          Question {currentQuestionIndex + 1} of {test.questions.length}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold mb-4">{currentQuestion.text}</h2>

            {currentQuestion.type === "coding" ? (
  <CodeEditor
    value={answers[currentQuestion.id] || currentQuestion.starterCode || ""}
    onChange={handleAnswerChange}
  />
) : currentQuestion.options && Array.isArray(currentQuestion.options) ? (
  <div className="space-y-3 mt-4">
    {currentQuestion.options.map((opt) => (
      <button
        key={opt.id}
        onClick={() => handleMCQSelect(opt.id)}
        className={`w-full text-left p-3 rounded-lg border ${
          answers[currentQuestion.id] === opt.id
            ? "border-indigo-500 bg-indigo-50"
            : "border-gray-300 hover:bg-gray-50"
        }`}
      >
        {opt.label}
      </button>
    ))}
  </div>
) : (
  <div className="text-red-500 p-4 bg-red-50 rounded">
    ❌ Invalid question format. Missing options or type.
  </div>
)}
          </div>

          <div className="flex justify-between mt-6">
            <button
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              ← Previous
            </button>
            {currentQuestionIndex === test.questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Submit Test 🚀
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                Next →
              </button>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-900 rounded-lg p-4 text-center text-white">
            <div className="w-full h-48 bg-gray-800 flex items-center justify-center rounded">
              📹 Camera Feed<br />
              <span className="text-sm text-gray-400">(WebRTC will go here)</span>
            </div>
            <p className="mt-2 text-sm">Live Monitoring Active</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="font-bold text-red-600 mb-2">⚠️ Anti-Cheat Alerts</h3>
            <AntiCheatAlerts alerts={alerts} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TakeTest;