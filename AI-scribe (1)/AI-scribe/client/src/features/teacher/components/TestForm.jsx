import { useState } from "react";

function TestForm({ onGenerate }) {
  const [numQuestions, setNumQuestions] = useState(1);
  const [topics, setTopics] = useState([]);

  const handleTopicChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setTopics((prev) => [...prev, value]);
    } else {
      setTopics((prev) => prev.filter((t) => t !== value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const dummyQuestions = Array.from({ length: numQuestions }, (_, i) => ({
      id: i + 1,
      type: "coding", // ✅ critical for TakeTest.jsx
      title: `Coding Question ${i + 1}`,
      description: `Write a program related to ${topics.join(", ") || "General"}`,
      question: `Implement a function for ${topics[0] || "basic"} problem`,
      starterCode: `// Solve the ${topics[0] || "general"} problem\nfunction solution() {\n  // your code here\n}`,
    }));

    // ✅ Save FULL test object
    const fullTest = {
      id: "test-" + Date.now(),
      title: `Coding Test - ${new Date().toLocaleDateString()}`,
      description: "Automatically generated coding challenge",
      createdAt: new Date().toISOString(),
      questions: dummyQuestions,
    };

    localStorage.setItem("studentQuestions", JSON.stringify(fullTest));
    onGenerate(dummyQuestions);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 p-6 bg-gradient-to-br from-blue-50 via-purple-50 to-teal-50 rounded-xl shadow-md"
    >
      <div>
        <label className="block mb-2 font-semibold text-teal-700">
          Number of Questions
        </label>
        <input
          type="number"
          value={numQuestions}
          min="1"
          className="border border-gray-300 p-2 rounded-lg w-32 shadow-sm focus:ring-2 focus:ring-teal-400 focus:outline-none"
          onChange={(e) => setNumQuestions(Number(e.target.value))}
        />
      </div>

      <div>
        <label className="block mb-2 font-semibold text-teal-700">
          Select Topics
        </label>
        <div className="flex flex-wrap gap-4">
          {["C", "Java", "Python", "DSA"].map((topic) => (
            <label
              key={topic}
              className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border shadow-sm hover:bg-blue-50 cursor-pointer"
            >
              <input
                type="checkbox"
                value={topic}
                onChange={handleTopicChange}
                className="text-teal-600 focus:ring-teal-500"
              />
              <span className="text-gray-700">{topic}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="px-6 py-3 bg-gradient-to-r from-teal-400 to-blue-400 text-white rounded-lg shadow hover:from-teal-500 hover:to-blue-500 transition"
      >
        🚀 Generate Questions
      </button>
    </form>
  );
}

export default TestForm;