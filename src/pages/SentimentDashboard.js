import { useEffect, useState } from "react";
import { getFeedback } from "../api/api";

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

export default function SentimentDashboard() {

  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getFeedback();
    setFeedback(res);
  };

  // 🎯 GROUP DATA BY CATEGORY
  const categories = ["church", "hotel", "park", "event"];

  const chartData = categories.map(cat => {
    const filtered = feedback.filter(f => f.category === cat);

    const avg =
      filtered.length > 0
        ? filtered.reduce((sum, item) => sum + parseInt(item.rating), 0) / filtered.length
        : 0;

    return {
      name: cat,
      value: Math.round(avg * 20) // convert to percentage
    };
  });

  const barData = categories.map(cat => {
    const filtered = feedback.filter(f => f.category === cat);

    const avg =
      filtered.length > 0
        ? filtered.reduce((sum, item) => sum + parseInt(item.rating), 0) / filtered.length
        : 0;

    return {
      category: cat,
      rating: avg.toFixed(1)
    };
  });

  const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#ef4444"];

  return (
    <div style={{ padding: 20, background: "#f1f5f9", minHeight: "100vh" }}>

      <h2>📊 Mandaluyong Sentiment Dashboard (LIVE DATA)</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

        {/* PIE */}
        <div style={{ background: "white", padding: 20 }}>
          <h3>Overall Sentiment</h3>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={chartData} dataKey="value" outerRadius={90} label>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* BAR */}
        <div style={{ background: "white", padding: 20 }}>
          <h3>Average Rating per Category</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="category" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Bar dataKey="rating" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* ADMIN TABLE */}
      <div style={{ marginTop: 20, background: "white", padding: 20 }}>
        <h3>📋 Recent Feedback</h3>

        <table width="100%" border="1">
          <thead>
            <tr>
              <th>User</th>
              <th>Category</th>
              <th>Place</th>
              <th>Rating</th>
              <th>Comment</th>
            </tr>
          </thead>

          <tbody>
            {feedback.map((item, i) => (
              <tr key={i}>
                <td>{item.user}</td>
                <td>{item.category}</td>
                <td>{item.place}</td>
                <td>{item.rating}</td>
                <td>{item.comment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}