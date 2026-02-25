// Level 2 — Navbar
// ✅ Grabs user directly from context — no prop drilling required!
import React from "react";
import { useUser } from "./UserContext";

export default function Navbar() {
  // 🔑 This is the magic — pull data straight from context
  const { user, handleLogout, handleLogin } = useUser();

  return (
    <nav style={styles.navbar}>
      <strong>MyApp</strong>
      {user ? (
        <div>
          <span style={{ marginRight: 8 }}>👋 {user.name}</span>
          <button onClick={handleLogout} style={styles.btn}>
            Logout
          </button>
        </div>
      ) : (
        <button onClick={handleLogin} style={styles.btnLogin}>
          Login
        </button>
      )}
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#343a40",
    color: "#fff",
    padding: "0.5rem 1rem",
    borderRadius: 6,
    marginBottom: "1rem",
  },
  btn: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "0.35rem 0.75rem",
    borderRadius: 4,
    cursor: "pointer",
  },
  btnLogin: {
    background: "#28a745",
    color: "#fff",
    border: "none",
    padding: "0.35rem 0.75rem",
    borderRadius: 4,
    cursor: "pointer",
  },
};
