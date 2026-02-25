// ============================================================
// 1️⃣  CREATE THE CONTEXT
// ============================================================
// This file is the single source of truth.
// We create the context AND export a custom provider component
// that wraps the state + actions together.
// ============================================================

import React, { createContext, useContext, useState } from "react";

// Step 1 — Create the context object
const UserContext = createContext(null);

// Step 2 — Build a Provider component that owns the state
export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "Jane Doe",
    email: "jane@example.com",
    role: "Instructor",
    avatar: "https://i.pravatar.cc/150?u=jane",
  });

  const handleLogout = () => setUser(null);
  const handleLogin = () =>
    setUser({
      name: "Jane Doe",
      email: "jane@example.com",
      role: "Instructor",
      avatar: "https://i.pravatar.cc/150?u=jane",
    });

  // The value prop is the data every consumer will receive
  return (
    <UserContext.Provider value={{ user, handleLogout, handleLogin }}>
      {children}
    </UserContext.Provider>
  );
}

// Step 3 — Custom hook for convenience (best practice!)
// Instead of importing UserContext + useContext everywhere,
// consumers just call useUser().
export function useUser() {
  const context = useContext(UserContext);
  if (context === null) {
    throw new Error("useUser() must be used inside a <UserProvider>");
  }
  return context;
}
