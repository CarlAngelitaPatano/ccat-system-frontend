import { useState } from "react";
import { loginUser } from "../api/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await loginUser(username, password);

    console.log("LOGIN RESPONSE:", res);

    if (res.status === "success") {
      localStorage.setItem("token", res.token);
      window.location.href = "/dashboard";
    } else {
      alert(res.message || "Login failed");
    }
  };

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      justifyContent: "center",
      alignItems: "center",
      background: "#f3f4f6"
    }}>
      <form onSubmit={handleLogin} style={{
        padding: "30px",
        background: "white",
        borderRadius: "10px",
        width: "300px"
      }}>

        <h2>Login</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button type="submit" style={{
          width: "100%",
          padding: "10px",
          background: "#2563eb",
          color: "white"
        }}>
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;