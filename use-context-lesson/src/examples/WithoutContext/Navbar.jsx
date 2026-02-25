// Level 2 — Navbar
// Needs user only to show the name & logout button, but had to receive
// it through Dashboard which didn't need it at all.
import React from "react";

export default function Navbar({ user, handleLogout, handleLogin }) {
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
