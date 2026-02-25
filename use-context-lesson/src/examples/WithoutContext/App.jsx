// ============================================================
// ❌ WITHOUT useContext — "Prop Drilling" Example
// ============================================================
// The user object must be passed through EVERY intermediate
// component even if that component doesn't need it.
//
// App  →  Dashboard  →  Sidebar  →  UserProfile  →  UserGreeting
//  └──────────────────────────────────────────────────────────┘
//        user prop threaded through 4 levels deep!
// ============================================================

import React, { useState } from "react";
import Dashboard from "./Dashboard";

export default function AppWithoutContext() {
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

  return (
    <div style={styles.app}>
      <h1>❌ Without useContext (Prop Drilling)</h1>
      <p style={styles.note}>
        Notice how <code>user</code> and <code>handleLogout</code> must be
        passed through <strong>every</strong> intermediate component — even the
        ones that don't use them.
      </p>

      {/* 👇 Level 0 → Level 1: props start here */}
      <Dashboard
        user={user}
        handleLogout={handleLogout}
        handleLogin={handleLogin}
      />
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "sans-serif",
    maxWidth: 700,
    margin: "2rem auto",
    padding: "1rem",
  },
  note: {
    background: "#fff3cd",
    padding: "0.75rem",
    borderRadius: 6,
    border: "1px solid #ffc107",
  },
};
