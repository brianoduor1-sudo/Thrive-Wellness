import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("thrive_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = ({
    email,
    name,
    town = "Ruiru Hub",
    role = "Community Member",
  }) => {
    const profile = {
      name: name || email.split("@")[0],
      email,
      town,
      role,
      bridgeStage: 1,
      streakDays: 5,
    };
    setUser(profile);
    localStorage.setItem("thrive_user", JSON.stringify(profile));
  };

  const updateBridgeStage = (newStage) => {
    if (!user) return;
    const updated = { ...user, bridgeStage: newStage };
    setUser(updated);
    localStorage.setItem("thrive_user", JSON.stringify(updated));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("thrive_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateBridgeStage }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
