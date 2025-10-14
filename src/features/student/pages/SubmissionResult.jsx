// src/features/student/pages/SubmissionResult.jsx
import React, { useEffect, useState } from "react";

const SubmissionResult = () => {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("studentSubmissions")) || [];
    setSubmissions(stored);
  }, []);

  return (
    <div className="p-8 bg-gradient-to-br from-indigo-50 to-purple-100 min-h-screen">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">📊 Your Submissions</h1>

      {submissions.length === 0 ? (
        <p className="text-gray-600 text-lg mt-10 text-center">
          You haven't submitted any tests yet. Try one from Available Tests 🚀
        </p>
      ) : (
        <div className="space-y-6">
          {submissions.map((sub, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 border border-purple-200 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-purple-700">{sub.title}</h2>
              <p className="text-gray-600 mt-2">{sub.description}</p>

              <div className="mt-4 bg-gray-100 p-3 rounded-md font-mono text-sm text-gray-800">
                <strong>Your Code:</strong>
                <pre className="mt-2 whitespace-pre-wrap">{sub.code}</pre>
              </div>

              <div className="mt-4 bg-gray-900 text-green-400 p-3 rounded-md font-mono text-sm">
                <strong>Output:</strong>
                <pre className="mt-2 whitespace-pre-wrap">{sub.output}</pre>
              </div>

              <div className="mt-4 text-indigo-700 font-semibold">
                🏁 Score: <span className="text-green-600">{sub.score}/100</span>
              </div>

              <p className="text-gray-500 text-sm mt-2">⏱️ Submitted on: {sub.timestamp}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubmissionResult;
