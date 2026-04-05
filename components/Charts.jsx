import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { useEffect, useState } from "react";
import API from "../services/api";

function Charts() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await API.get("/applications");

      const apps = res.data;

      const counts = {
        Applied: 0,
        Interview: 0,
        Rejected: 0,
      };

      apps.forEach((a) => counts[a.status]++);

      const chartData = [
        { name: "Applied", value: counts.Applied },
        { name: "Interview", value: counts.Interview },
        { name: "Rejected", value: counts.Rejected },
      ];

      setData(chartData);
    };

    fetchData();
  }, []);

  const COLORS = ["#facc15", "#3b82f6", "#ef4444"];

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      <h2 className="text-lg font-semibold mb-4">Analytics</h2>

      <PieChart width={300} height={250}>
        <Pie data={data} dataKey="value" outerRadius={80} label>
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}

export default Charts;
