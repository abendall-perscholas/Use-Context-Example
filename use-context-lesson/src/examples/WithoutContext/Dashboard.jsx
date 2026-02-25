// Level 1 — Dashboard
// Dashboard does NOT use `user` itself but MUST accept and forward it.
import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Dashboard({ user, handleLogout, handleLogin }) {
  return (
    <div style={styles.dashboard}>
      <h2>
        📊 Dashboard{" "}
        <span style={styles.badge}>
          — receives user, handleLogout, handleLogin (doesn't need them)
        </span>
      </h2>

      {/* 👇 Level 1 → Level 2: passing props down again */}
      <Navbar user={user} handleLogout={handleLogout} handleLogin={handleLogin} />
      <Sidebar user={user} />
    </div>
  );
}

const styles = {
  dashboard: {
    border: "2px dashed #6c757d",
    padding: "1rem",
    marginTop: "1rem",
    borderRadius: 8,
  },
  badge: {
    fontSize: "0.75rem",
    color: "#dc3545",
  },
};
