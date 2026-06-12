import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";

import UserLogin from "./pages/UserLogin";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import { AuthContext } from "./context/AuthContext";

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <p>Loading...</p>;

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<UserLogin />} />

        {/* USER ROUTE */}
        <Route
          path="/dashboard"
          element={
            user && user.role === "user"
              ? <UserDashboard />
              : <Navigate to="/" />
          }
        />

        {/* ADMIN ROUTE */}
        <Route
          path="/admin-dashboard"
          element={
            user && user.role === "admin"
              ? <AdminDashboard />
              : <Navigate to="/" />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;