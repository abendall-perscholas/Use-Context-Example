// Level 3 — UserProfile
// Finally uses the user prop! But also forwards it one more level.
import React from "react";
import UserGreeting from "./UserGreeting";

export default function UserProfile({ user }) {
  if (!user) return <p>No user logged in.</p>;

  return (
    <div style={styles.card}>
      <h4>👤 User Profile</h4>
      <img
        src={user.avatar}
        alt={user.name}
        style={styles.avatar}
      />
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>

      {/* 👇 Level 3 → Level 4: STILL passing */}
      <UserGreeting user={user} />
    </div>
  );
}

const styles = {
  card: {
    border: "2px dashed #6f42c1",
    padding: "1rem",
    borderRadius: 8,
    marginTop: "0.5rem",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: "50%",
  },
};
