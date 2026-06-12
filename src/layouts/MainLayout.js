import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  MapPin,
  MessageSquare,
  BarChart3,
  LogOut
} from "lucide-react";

import { logoutUser } from "../api/api";

export default function MainLayout({ children }) {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "260px",
        background: "#0f172a",
        color: "white",
        padding: "20px"
      }}>

        <h2>🏛 Mandaluyong CCAT</h2>

        <MenuItem icon={<LayoutDashboard />} text="Dashboard"
          onClick={() => navigate("/dashboard")} />

        <MenuItem icon={<MapPin />} text="Establishments"
          onClick={() => navigate("/establishments")} />

        <MenuItem icon={<MessageSquare />} text="Feedback"
          onClick={() => navigate("/feedback")} />

        <MenuItem icon={<BarChart3 />} text="Sentiment"
          onClick={() => navigate("/sentiment")} />

        <button
          onClick={logoutUser}
          style={{
            marginTop: "40px",
            width: "100%",
            background: "red",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "8px"
          }}
        >
          <LogOut size={16} /> Logout
        </button>

      </div>

      {/* CONTENT */}
      <div style={{ flex: 1, background: "#f1f5f9", padding: "20px" }}>
        {children}
      </div>

    </div>
  );
}

function MenuItem({ icon, text, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        gap: "10px",
        padding: "10px",
        cursor: "pointer"
      }}
    >
      {icon}
      {text}
    </div>
  );
}