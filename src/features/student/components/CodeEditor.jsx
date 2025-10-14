// src/features/student/components/CodeEditor.jsx
import React from "react";

const CodeEditor = ({ value, onChange, language = "javascript" }) => {
  return (
    <div className="border rounded-lg p-4 bg-gray-900 text-white">
      <textarea
        className="w-full h-64 bg-transparent outline-none font-mono text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write your code here..."
      />
    </div>
  );
};

export default CodeEditor; // 👈 THIS IS REQUIRED