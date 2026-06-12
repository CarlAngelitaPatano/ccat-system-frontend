import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, Tooltip, YAxis } from "recharts";
import { getDashboardStats } from "../api/api";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getDashboardStats();
    setData(res);
  };

  if (!data) return <p>Loading dashboard...</p>;

  const pieData = [
    { name: "Positive", value: data.sentiments.Positive },
    { name: "Neutral", value: data.sentiments.Neutral },
    { name: "Negative", value: data.sentiments.Negative }
  ];

  const COLORS = ["#22c55e", "#facc15", "#ef4444"];

  const barData = Object.keys(data.establishments).map((key) => {
    const est = data.establishments[key];

    return {
      name: key,
      Positive: est.Positive,
      Neutral: est.Neutral,
      Negative: est.Negative
    };
  });

  return (
    <MainLayout>

      <h1>🏙 Mandaluyong Tourism Analytics Dashboard</h1>

      {/* KPI CARDS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

        <Card title="Total Feedback" value={data.totalFeedback} />

        <Card title="Positive" value={data.sentiments.Positive} color="green" />

        <Card title="Neutral" value={data.sentiments.Neutral} color="goldenrod" />

        <Card title="Negative" value={data.sentiments.Negative} color="red" />

      </div>

      {/* CHARTS */}
      <div style={{ display: "flex", marginTop: "30px", gap: "30px" }}>

        {/* PIE CHART */}
        <div style={{ background: "white", padding: "20px", borderRadius: "10px" }}>
          <h3>Sentiment Overview</h3>

          <PieChart width={300} height={250}>
            <Pie data={pieData} dataKey="value" label outerRadius={90}>
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        {/* BAR CHART */}
        <div style={{ background: "white", padding: "20px", borderRadius: "10px" }}>
          <h3>Establishment Sentiment</h3>

          <BarChart width={500} height={250} data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Positive" fill="#22c55e" />
            <Bar dataKey="Neutral" fill="#facc15" />
            <Bar dataKey="Negative" fill="#ef4444" />
          </BarChart>
        </div>

      </div>

    </MainLayout>
  );
}

/* KPI CARD */
function Card({ title, value, color }) {
  return (
    <div style={{
      background: "white",
      padding: "20px",
      borderRadius: "10px",
      flex: 1,
      textAlign: "center",
      borderLeft: `6px solid ${color || "#0f172a"}`
    }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}