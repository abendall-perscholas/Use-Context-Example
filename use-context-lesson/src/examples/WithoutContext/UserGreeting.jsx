// Level 4 — UserGreeting  (deepest leaf)
// This is 4 levels deep.  The `user` prop had to travel through
// Dashboard → Sidebar → UserProfile just to get here.
import React from "react";

export default function UserGreeting({ user }) {
  if (!user) return null;

  return (
    <div style={styles.greeting}>
      <h5>
        🎉 Welcome back, {user.name}!{" "}
        <span style={styles.badge}>— Level 4 deep!</span>
      </h5>
      <p>You are logged in as <em>{user.role}</em>.</p>
    </div>
  );
}

const styles = {
  greeting: {
    background: "#f8d7da",
    padding: "0.75rem",
    borderRadius: 6,
    marginTop: "0.5rem",
  },
  badge: {
    fontSize: "0.7rem",
    color: "#dc3545",
  },
};
