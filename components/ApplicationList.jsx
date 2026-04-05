import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function ApplicationList() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications", {
        params: { search, status },
      });
      setApplications(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [search, status]);

  // ✅ DELETE CONFIRM
  const handleDelete = async () => {
    try {
      await API.delete(`/applications/${selectedId}`);
      toast.success("Deleted successfully 🗑️");
      fetchApplications();
      setShowModal(false);
      setSelectedId(null);
    } catch (error) {
      toast.error("Delete failed ❌");
    }
  };

  // ✅ UPDATE STATUS
  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`/applications/${id}`, { status: newStatus });
      toast.success("Status updated ✅");
      fetchApplications();
    } catch (error) {
      toast.error("Update failed ❌");
    }
  };

  return (
    <div className="mt-4">
      {/* 🔍 Search + Filter */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
        </select>
      </div>

      {/* 📊 TABLE */}
      <div className="overflow-x-auto max-h-[900px] overflow-y-auto">
        <table className="w-full bg-white rounded-xl shadow">
          <thead className="sticky top-0 bg-gray-100 text-gray-700 z-10">
            <tr className="bg-gray-100 text-gray-700">
              <th className="p-3 text-left">Company</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Link</th>
              <th className="p-3 text-left">Notes</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr
                key={app._id}
                className="border-t hover:bg-purple-50 transition"
              >
                <td className="p-3">{app.company}</td>
                <td className="p-3">{app.role}</td>

                {/* STATUS */}
                <td className="p-3 space-y-1">
                  <span
                    className={`block px-2 py-1 rounded text-white text-sm ${
                      app.status === "Applied"
                        ? "bg-yellow-500"
                        : app.status === "Interview"
                          ? "bg-blue-500"
                          : "bg-red-500"
                    }`}
                  >
                    {app.status}
                  </span>

                  <select
                    value={app.status}
                    onChange={(e) =>
                      handleStatusChange(app._id, e.target.value)
                    }
                    className="border p-1 rounded w-full text-sm"
                  >
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Rejected</option>
                  </select>
                </td>

                {/* LINK */}
                <td className="p-3">
                  <a
                    href={app.jobLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-purple-600 hover:underline"
                  >
                    View
                  </a>
                </td>

                {/* NOTES */}
                <td className="p-3">{app.notes || "-"}</td>

                {/* DATE */}
                <td className="p-3">
                  {new Date(app.appliedDate).toLocaleDateString()}
                </td>

                {/* DELETE */}
                <td className="p-3">
                  <button
                    onClick={() => {
                      setSelectedId(app._id);
                      setShowModal(true);
                    }}
                    className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-lg hover:scale-105 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔥 CUSTOM DELETE MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">
            <h2 className="text-lg font-semibold mb-3 text-gray-800">
              Confirm Delete
            </h2>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this application?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplicationList;
