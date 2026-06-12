import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function UserLogin() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await login(username, password);

    console.log("LOGIN RESPONSE:", res);

    if (res.status === "success") {

      const role = res.user.role; // ✅ FIXED

      if (role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/dashboard");
      }

    } else {
      alert(res.message);
    }
  };

  return (
    <div style={box}>
      <div style={card}>
        <h2>Login (Admin & User)</h2>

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

        <button onClick={handleLogin} style={btn}>
          Login
        </button>

        <button onClick={() => navigate("/register")} style={btn2}>
          Create Account
        </button>
      </div>
    </div>
  );
}

/* UI STYLES */

const box = {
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
  background: "#1d4ed8",
  color: "white",
  border: "none"
};