import { createContext, useState } from "react";
import { loginUserPublic } from "../api/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [loading] = useState(false);

  const login = async (username, password) => {
    const res = await loginUserPublic(username, password);

    if (res.status === "success") {
      setUser(res.user);
      localStorage.setItem("user", JSON.stringify(res.user));
    }

    return res;
  };

  const logout = () => {
    setUser(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}