import { useEffect, useState } from "react";
import API from "../services/api";

function Stats() {
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    interview: 0,
    rejected: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const res = await API.get("/applications");

      const data = res.data;

      setStats({
        total: data.length,
        applied: data.filter((a) => a.status === "Applied").length,
        interview: data.filter((a) => a.status === "Interview").length,
        rejected: data.filter((a) => a.status === "Rejected").length,
      });
    };

    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-4 rounded-xl shadow text-center">
        <h3 className="text-gray-500">Total</h3>
        <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
      </div>

      <div className="bg-yellow-100 p-4 rounded-xl shadow text-center">
        <h3 className="text-yellow-600">Applied</h3>
        <p className="text-2xl font-bold">{stats.applied}</p>
      </div>

      <div className="bg-blue-100 p-4 rounded-xl shadow text-center">
        <h3 className="text-blue-600">Interview</h3>
        <p className="text-2xl font-bold">{stats.interview}</p>
      </div>

      <div className="bg-red-100 p-4 rounded-xl shadow text-center">
        <h3 className="text-red-600">Rejected</h3>
        <p className="text-2xl font-bold">{stats.rejected}</p>
      </div>
    </div>
  );
}

export default Stats;
