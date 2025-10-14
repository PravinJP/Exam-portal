// client/src/features/admin/pages/components/CreateStudentForm.jsx
import { useState } from "react";

const CreateStudentForm = () => {
  const [formData, setFormData] = useState({
    id: "",
    dept: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const newStudent = { ...formData, role: "student" };
    users.push(newStudent);
    localStorage.setItem("users", JSON.stringify(users));
    window.dispatchEvent(new Event("usersUpdated"));

    setFormData({ id: "", dept: "", password: "" });
    console.log("Student Created:", newStudent);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md align-center">
      <input
        type="text"
        name="id"
        placeholder="Student ID (e.g., 23aiml001)"
        value={formData.id}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
      />
      <select
        name="dept"
        value={formData.dept}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
      >
        <option value="">Select Department</option>
        <option value="AIML">AIML</option>
        <option value="IT">IT</option>
        <option value="CSE">CSE</option>
      </select>
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
      />
      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Create Student
      </button>
    </form>
  );
};

export default CreateStudentForm;