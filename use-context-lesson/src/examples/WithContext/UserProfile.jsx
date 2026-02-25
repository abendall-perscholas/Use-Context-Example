// Level 3 — UserProfile
// ✅ Grabs user directly from context!
import React from "react";
import { useUser } from "./UserContext";
import UserGreeting from "./UserGreeting";

export default function UserProfile() {
  // 🔑 Pull user from context — no prop needed
  const { user } = useUser();

  if (!user) return <p>No user logged in.</p>;

  return (
    <div style={styles.card}>
      <h4>👤 User Profile</h4>
      <img src={user.avatar} alt={user.name} style={styles.avatar} />
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Role:</strong> {user.role}
      </p>

      {/* 👇 No props forwarded! */}
      <UserGreeting />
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
