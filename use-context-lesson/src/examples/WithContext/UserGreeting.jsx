// Level 4 — UserGreeting  (deepest leaf)
// ✅ Grabs user directly from context!
// No prop drilling — it just calls useUser().
import React from "react";
import { useUser } from "./UserContext";

export default function UserGreeting() {
  // 🔑 Pull user from context — even at the deepest level
  const { user } = useUser();

  if (!user) return null;

  return (
    <div style={styles.greeting}>
      <h5>
        🎉 Welcome back, {user.name}!{" "}
        <span style={styles.badge}>— Level 4 deep, zero props! ✅</span>
      </h5>
      <p>
        You are logged in as <em>{user.role}</em>.
      </p>
    </div>
  );
}

const styles = {
  greeting: {
    background: "#d4edda",
    padding: "0.75rem",
    borderRadius: 6,
    marginTop: "0.5rem",
  },
  badge: {
    fontSize: "0.7rem",
    color: "#28a745",
  },
};
