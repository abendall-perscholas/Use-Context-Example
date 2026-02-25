// Level 2 — Sidebar
// Sidebar does NOT use `user` itself but MUST accept and forward it.
import React from "react";
import UserProfile from "./UserProfile";

export default function Sidebar({ user }) {
  return (
    <div style={styles.sidebar}>
      <h3>
        📁 Sidebar{" "}
        <span style={styles.badge}>— receives user (doesn't need it)</span>
      </h3>
      <ul>
        <li>Home</li>
        <li>Settings</li>
        <li>Reports</li>
      </ul>

      {/* 👇 Level 2 → Level 3: still passing */}
      <UserProfile user={user} />
    </div>
  );
}

const styles = {
  sidebar: {
    border: "2px dashed #17a2b8",
    padding: "1rem",
    borderRadius: 8,
  },
  badge: {
    fontSize: "0.75rem",
    color: "#dc3545",
  },
};
