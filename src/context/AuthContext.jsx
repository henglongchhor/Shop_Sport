import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user from localStorage when page reloads
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Save current logged-in user
  const saveUser = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // ✅ Register (only saves, doesn't log in)
  const register = (email, password, name) => {
    const newUser = {
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    const existingUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");

    // Check if email already exists
    if (existingUsers.some((u) => u.email === email)) {
      alert("⚠️ This email is already registered!");
      return false;
    }

    existingUsers.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));

    alert("✅ Account created successfully! Please log in.");
    return true;
  };

  // ✅ Login user
  const login = (email, password) => {
    const stored = localStorage.getItem("registeredUsers");
    if (!stored) return false;

    const users = JSON.parse(stored);
    const matchedUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (matchedUser) {
      saveUser(matchedUser);
      return true;
    }

    return false;
  };

  // ✅ Update profile (update both current user & registered list)
  const updateProfile = (name, email, password) => {
    const updatedUser = { ...user, name, email, password };

    // Update "registeredUsers" array
    const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
    const updatedUsers = users.map((u) =>
      u.email === user.email ? updatedUser : u
    );

    localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, register, login, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
