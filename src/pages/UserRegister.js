import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/api";

export default function UserRegister() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    const res = await registerUser(username, password);

    if (res.status === "success") {
      alert("Account created successfully!");
      navigate("/");
    } else {
      alert(res.message);
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2>Create Account</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button onClick={handleRegister} style={btn}>
          Register
        </button>

        <button onClick={() => navigate("/")} style={btn2}>
          Back to Login
        </button>
      </div>
    </div>
  );
}

const container = {
  display: "flex",
  height: "100vh",
  justifyContent: "center",
  alignItems: "center",
  background: "#f1f5f9"
};

const card = {
  width: "320px",
  padding: "20px",
  background: "white",
  borderRadius: "10px"
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "8px 0"
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "#0f172a",
  color: "white",
  border: "none"
};

const btn2 = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  background: "#64748b",
  color: "white",
  border: "none"
};