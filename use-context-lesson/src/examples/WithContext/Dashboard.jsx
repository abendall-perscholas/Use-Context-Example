// Level 1 — Dashboard
// ✅ No user prop!  Dashboard just renders children.
import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Dashboard() {
  return (
    <div style={styles.dashboard}>
      <h2>
        📊 Dashboard{" "}
        <span style={styles.badge}>— receives NO user props ✅</span>
      </h2>

      {/* 👇 No props forwarded! */}
      <Navbar />
      <Sidebar />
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
    color: "#28a745",
  },
};
