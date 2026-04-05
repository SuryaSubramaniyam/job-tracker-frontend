import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function ApplicationForm({ fetchApplications }) {
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    jobLink: "",
    notes: "",
  });

  const [resume, setResume] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("company", form.company);
      formData.append("role", form.role);
      formData.append("status", form.status);
      formData.append("jobLink", form.jobLink);
      formData.append("notes", form.notes);
      formData.append("resume", resume);

      await API.post("/applications", formData);

      toast.success("Application Added Successfully ");

      setForm({ company: "", role: "", status: "Applied" });
      setResume(null);

      fetchApplications(); // refresh list
    } catch (error) {
      console.error(error);
      toast.error("Failed to add application ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold">Add Job Application</h2>

      <input
        type="text"
        name="company"
        placeholder="Company"
        value={form.company}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        required
      />

      <input
        type="text"
        name="role"
        placeholder="Role"
        value={form.role}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        required
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
      </select>
      <input
        type="text"
        name="jobLink"
        placeholder="Job Link"
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <textarea
        name="notes"
        placeholder="Notes"
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <input
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="w-full"
      />
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold 
  bg-gradient-to-r from-purple-600 to-pink-500 
  hover:scale-[1.02] transition"
      >
        ➕ Add Application
      </button>
    </form>
  );
}

export default ApplicationForm;
