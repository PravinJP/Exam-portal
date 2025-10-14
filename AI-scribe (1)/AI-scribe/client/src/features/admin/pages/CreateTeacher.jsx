// client/src/features/admin/pages/CreateTeacher.jsx
import CreateTeacherForm from "./components/CreateTeacherForm";

const CreateTeacher = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="backdrop-blur-md bg-white/80 shadow-2xl w-[600px] rounded-xl border border-gray-200 p-10">
      <h1 className="text-2xl font-bold mb-4">Create Teacher</h1>
      <CreateTeacherForm />
      </div>
    </div>
  );
};

export default CreateTeacher;
