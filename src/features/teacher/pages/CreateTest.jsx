import { useState } from "react";
import TestForm from "../components/TestForm";

function CreateTest() {
  const [questions, setQuestions] = useState([]);

  const handleGenerate = (dummyQuestions) => {
    // Ensure each question has a stable ID (in case TestForm doesn't provide one)
    const questionsWithId = dummyQuestions.map((q, i) => ({
      ...q,
      id: q.id || `q-${Date.now()}-${i}`,
    }));
    setQuestions(questionsWithId);
  };

  const handleSend = () => {
    if (questions.length === 0) {
      alert("Please generate questions first!");
      return;
    }

    const newTest = {
      id: "test-" + Date.now(),
      title: `Coding Test - ${new Date().toLocaleDateString()}`,
      description: "Automatically generated coding challenge",
      createdAt: new Date().toISOString(),
      questions: questions,
    };

    localStorage.setItem("studentQuestions", JSON.stringify(newTest));
    window.dispatchEvent(new Event("testSent"));
    alert("✅ Test sent to all students!");
    setQuestions([]); // Clear after sending
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen">
      <h2 className="text-2xl font-bold text-indigo-700">✍️ Create Coding Test</h2>

      <TestForm onGenerate={handleGenerate} />

      {questions.length > 0 && (
        <div className="mt-6 p-4 border rounded-lg bg-white shadow-md">
          <h3 className="text-lg font-semibold text-indigo-600 mb-3">
            Generated Questions
          </h3>
          <ul className="space-y-3">
            {questions.map((q, index) => (
              <li key={q.id || index} className="p-3 border rounded bg-indigo-50">
                <h4 className="font-bold text-indigo-700">{q.title}</h4>
                <p className="text-gray-700">{q.description}</p>
                <pre className="bg-white border border-gray-200 p-2 mt-2 rounded text-sm text-gray-800 overflow-x-auto">
                  {q.question}
                </pre>
              </li>
            ))}
          </ul>

          <button
            onClick={handleSend}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          >
            🚀 Send to Students
          </button>
        </div>
      )}
    </div>
  );
}

export default CreateTest;