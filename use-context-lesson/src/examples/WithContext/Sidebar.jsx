// Level 2 — Sidebar
// ✅ No user prop!  Sidebar just renders children.
import React from "react";
import UserProfile from "./UserProfile";

export default function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h3>
        📁 Sidebar{" "}
        <span style={styles.badge}>— receives NO user props ✅</span>
      </h3>
      <ul>
        <li>Home</li>
        <li>Settings</li>
        <li>Reports</li>
      </ul>

      {/* 👇 No props forwarded! */}
      <UserProfile />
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
    color: "#28a745",
  },
};
