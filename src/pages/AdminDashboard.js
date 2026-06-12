import { useEffect, useState, useContext } from "react";
import { getFeedback } from "../api/api";
import { AuthContext } from "../context/AuthContext";
import jsPDF from "jspdf";

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";

export default function AdminDashboard() {

  const { logout, user } = useContext(AuthContext);

  const [feedback, setFeedback] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await getFeedback();
      // handle both raw array OR axios response
      setFeedback(res?.data || res || []);
    } catch (err) {
      console.error("Failed to load feedback:", err);
    }
  };

  const filteredData =
    filter === "all"
      ? feedback
      : feedback.filter(f => f.category === filter);

  const categories = ["church", "hotel", "park", "event"];

  // PIE CHART
  const pieData = categories.map(cat => {
    const items = filteredData.filter(f => f.category === cat);
    const avg =
      items.length > 0
        ? items.reduce((s, i) => s + Number(i.rating), 0) / items.length
        : 0;

    return {
      name: cat.toUpperCase(),
      value: Math.round(avg * 20)
    };
  });

  // BAR CHART
  const barData = categories.map(cat => {
    const items = filteredData.filter(f => f.category === cat);
    const avg =
      items.length > 0
        ? items.reduce((s, i) => s + Number(i.rating), 0) / items.length
        : 0;

    return {
      category: cat.toUpperCase(),
      rating: Number(avg.toFixed(2))
    };
  });

  const topPlaces = [...filteredData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#ef4444"];

  const total = filteredData.length;

  const avg =
    total > 0
      ? (filteredData.reduce((s, i) => s + Number(i.rating), 0) / total).toFixed(2)
      : 0;

  // 📄 EXPORT PDF
  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("CCAT Mandaluyong Tourism Report", 10, 10);

    doc.setFontSize(11);
    doc.text(`Total Feedback: ${total}`, 10, 20);
    doc.text(`Average Rating: ${avg}`, 10, 30);

    let y = 45;

    filteredData.forEach((item, i) => {
      doc.text(
        `${i + 1}. ${item.place} - ${item.rating}/5 (${item.category})`,
        10,
        y
      );
      y += 8;
    });

    doc.save("CCAT_Mandaluyong_Report.pdf");
  };

  // LOGOUT
  const handleLogout = () => {
    logout();
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <div style={header}>
        <h1>🏛 CCAT Mandaluyong Tourism System</h1>
        <p>City Cultural Affairs & Tourism Analytics Dashboard</p>

        <p style={{ opacity: 0.7 }}>
          Welcome, <b>{user?.username || "Admin"}</b>
        </p>

        <div style={btnRow}>
          <button style={btn} onClick={exportPDF}>
            📄 Export Report
          </button>

          <button style={logoutBtn} onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* FILTER */}
      <div style={filterBox}>
        <label>Filter Category: </label>
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="church">Church</option>
          <option value="hotel">Hotel</option>
          <option value="park">Park</option>
          <option value="event">Event</option>
        </select>
      </div>

      {/* KPI */}
      <div style={kpiGrid}>
        <div style={kpiCard}>📊 Total Feedback<br /><b>{total}</b></div>
        <div style={kpiCard}>⭐ Avg Rating<br /><b>{avg}/5</b></div>
        <div style={kpiCard}>🏛 City<br /><b>Mandaluyong</b></div>
        <div style={kpiCard}>📍 System Status<br /><b>Active</b></div>
      </div>

      {/* CHARTS */}
      <div style={grid}>

        <div style={card}>
          <h3>Sentiment Distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={85} label>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={card}>
          <h3>Category Ratings</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData}>
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="rating" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* TOP PLACES */}
      <div style={card}>
        <h3>🏆 Top Rated Places</h3>
        <ul>
          {topPlaces.map((p, i) => (
            <li key={i}>
              🏛 {p.place} — ⭐ {p.rating}
            </li>
          ))}
        </ul>
      </div>

      {/* TABLE */}
      <div style={table}>
        <h3>Feedback Records</h3>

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
            {filteredData.map((f, i) => (
              <tr key={i}>
                <td>{f.user}</td>
                <td>{f.category}</td>
                <td>{f.place}</td>
                <td>{f.rating}</td>
                <td>{f.comment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  padding: "20px",
  fontFamily: "Arial, sans-serif",
  background: "#f5f7fb"
};

const header = {
  marginBottom: "20px"
};

const btnRow = {
  marginTop: "10px",
  display: "flex",
  gap: "10px"
};

const btn = {
  padding: "8px 12px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  cursor: "pointer"
};

const logoutBtn = {
  ...btn,
  background: "#ef4444"
};

const filterBox = {
  margin: "20px 0"
};

const kpiGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "10px",
  marginBottom: "20px"
};

const kpiCard = {
  padding: "15px",
  background: "#fff",
  borderRadius: "8px",
  textAlign: "center",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
  marginBottom: "20px"
};

const card = {
  background: "#fff",
  padding: "15px",
  borderRadius: "8px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const table = {
  marginTop: "20px",
  background: "#fff",
  padding: "15px",
  borderRadius: "8px"
};