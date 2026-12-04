import { createContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check auth on page load
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      
      // 🔍 DEBUG: See what token is being used
      console.log("🔑 Token found in storage:", token);

      // Strict check: only proceed if token is a real string
      if (!token || token === "undefined" || token === "null" || token.trim() === "") {
        console.log("❌ No valid token. User is not logged in.");
        setLoading(false);
        return;
      }

      try {
        // ✅ Pass token explicitly in headers (don't rely on axios defaults)
        const res = await axios.get("http://localhost:5000/api/me", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        console.log("✅ Auth successful:", res.data);
        setUser(res.data);
      } catch (err) {
        console.error("❌ Token invalid or expired. Clearing storage.", err);
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (username, password) => {
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        username,
        password,
      });
      const { token, user } = res.data;
      
      // Save token
      localStorage.setItem("token", token);
      setUser(user);
      
      console.log("✅ Login successful!");
      return { success: true };
    } catch (err) {
      console.error("❌ Login failed:", err);
      return { success: false, message: err.response?.data?.message || "Login failed" };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;