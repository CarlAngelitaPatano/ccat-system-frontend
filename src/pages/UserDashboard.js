import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function UserDashboard() {

  const { user, logout } = useContext(AuthContext);
  const [mode, setMode] = useState("home");

  const handleLogout = () => {
    logout();
    localStorage.removeItem("user");
    localStorage.removeItem("user_token");
    window.location.replace("/");
  };

  const churches = [
    { name: "San Felipe Neri Parish Church", code: "SFN-001" },
    { name: "Our Lady of the Abandoned", code: "OLA-002" },
    { name: "San Roque Chapel", code: "SRC-003" },
    { name: "Sto. Rosario Chapel", code: "SRC-004" },
    { name: "Our Lady of Lourdes Chapel", code: "OLL-005" },
    { name: "St. Joseph Chapel", code: "SJC-006" },
    { name: "Holy Family Chapel", code: "HFC-007" },
    { name: "Immaculate Conception Chapel", code: "ICC-008" },
    { name: "Sacred Heart Chapel", code: "SHC-009" },
    { name: "Divine Mercy Shrine", code: "DMS-010" }
  ];

  const [visited, setVisited] = useState([]);
  const [inputCode, setInputCode] = useState("");
  const [selected, setSelected] = useState(null);

  const verifyVisit = () => {
    if (!selected) {
      alert("Please select a heritage site first");
      return;
    }

    if (inputCode === selected.code) {
      if (!visited.includes(selected.name)) {
        setVisited([...visited, selected.name]);
      }

      alert("✔ Visit Successfully Verified!");
      setInputCode("");
    } else {
      alert("❌ Invalid Verification Code");
    }
  };

  const completed = visited.length === churches.length;

  return (
    <div style={container}>

      {/* HEADER */}
      <div style={header}>
        <h1>Tourism and Cultural Information with Sentiment Analysis of CCAT Mandaluyong</h1>

        <p style={sub}>City Cultural Affairs & Tourism Office</p>

        <p style={tagline}>
          “Gawa, hindi salita!” • Mandaleño Disiplinado
        </p>

        <p style={welcome}>
          Welcome, <b>{user?.username}</b>
        </p>

        <button onClick={handleLogout} style={logoutBtn}>
          Logout
        </button>
      </div>

      {/* NAVIGATION */}
      <div style={nav}>
        <button onClick={() => setMode("home")} style={btn}>Home</button>
        <button onClick={() => setMode("trail")} style={btn}>Heritage Trail</button>
        <button onClick={() => setMode("hotels")} style={btn}>Hotels</button>
        <button onClick={() => setMode("events")} style={btn}>Events</button>
        <button onClick={() => setMode("explore")} style={btn}>Explore</button>
      </div>

      {/* HOME */}
      {mode === "home" && (
        <div style={card}>
          <h2>Welcome to Mandaluyong Tourism System</h2>
          <p>
            A digital LGU-style platform showcasing heritage, tourism,
            culture, hotels, and events in Mandaluyong City.
          </p>
        </div>
      )}

      {/* TRAIL */}
      {mode === "trail" && (
        <div style={grid}>

          <div style={card}>
            <h3>Heritage Churches</h3>

            {churches.map((c, i) => (
              <div
                key={i}
                onClick={() => setSelected(c)}
                style={{
                  padding: "8px",
                  cursor: "pointer",
                  borderBottom: "1px solid #e5e7eb",
                  background: selected?.name === c.name ? "#e0f2fe" : "transparent"
                }}
              >
                {c.name}
              </div>
            ))}
          </div>

          <div style={card}>
            <h3>Verification System</h3>

            <input
              placeholder="Enter Code (e.g SFN-001)"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              style={input}
            />

            <button onClick={verifyVisit} style={btnPrimary}>
              Verify Visit
            </button>

            <p>{visited.length} / {churches.length} Completed</p>

            {completed && (
              <div style={certBox}>
                🎉 Heritage Trail Completed<br />
                🏛 Mandaluyong City Cultural Achievement Award<br />
                📜 Certificate Available (Prototype)
              </div>
            )}
          </div>

        </div>
      )}

      {/* HOTELS */}
      {mode === "hotels" && (
        <div style={card}>
          <h2>Hotels in Mandaluyong</h2>
          <ul>
            <li>Edsa Shangri-La Manila</li>
            <li>The Linden Suites</li>
            <li>Go Hotels Mandaluyong</li>
            <li>BSA Twin Towers</li>
          </ul>
        </div>
      )}

      {/* EVENTS */}
      {mode === "events" && (
        <div style={card}>
          <h2>City Events</h2>
          <ul>
            <li>Foundation Day Celebration</li>
            <li>Greenfield Night Market</li>
            <li>Church Fiesta Events</li>
            <li>Cultural Exhibits</li>
          </ul>
        </div>
      )}

      {/* EXPLORE */}
      {mode === "explore" && (
        <div style={card}>
          <h2>Explore Mandaluyong</h2>
          <ul>
            <li>San Felipe Neri Church</li>
            <li>SM Megamall</li>
            <li>Greenfield District</li>
            <li>Mandaluyong City Hall</li>
          </ul>
        </div>
      )}

    </div>
  );
}

/* =========================
   CLEAN LGU STYLE (FINAL)
========================= */

const container = {
  padding: "20px",
  background: "#f8fafc",
  minHeight: "100vh",
  fontFamily: "Arial",
  color: "#0f172a"
};

const header = {
  textAlign: "center",
  marginBottom: "20px",
  background: "#ffffff",
  padding: "20px",
  borderRadius: "10px",
  border: "1px solid #e5e7eb"
};

const sub = {
  fontSize: "14px",
  color: "#1e40af"
};

const tagline = {
  fontSize: "13px",
  color: "#64748b"
};

const welcome = {
  marginTop: "8px",
  fontSize: "14px"
};

const logoutBtn = {
  marginTop: "10px",
  padding: "10px 15px",
  background: "#1e40af",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const nav = {
  display: "flex",
  justifyContent: "center",
  gap: "10px",
  marginBottom: "20px",
  flexWrap: "wrap"
};

const btn = {
  padding: "10px",
  background: "#e5e7eb",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const btnPrimary = {
  marginTop: "10px",
  padding: "10px",
  background: "#1e40af",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px"
};

const card = {
  background: "#ffffff",
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid #e5e7eb"
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  border: "1px solid #cbd5e1",
  borderRadius: "6px"
};

const certBox = {
  marginTop: "10px",
  padding: "10px",
  background: "#e0f2fe",
  borderRadius: "6px"
};