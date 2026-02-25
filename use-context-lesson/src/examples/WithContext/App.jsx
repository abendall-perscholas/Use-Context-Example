// ============================================================
// ✅ WITH useContext — No Prop Drilling!
// ============================================================
// The user object lives in context.  Components that need it
// simply call useUser() — no props passed through intermediaries.
//
// App (Provider wraps tree)
//   └─ Dashboard          ← no user prop!
//       ├─ Navbar          ← calls useUser() directly
//       └─ Sidebar         ← no user prop!
//           └─ UserProfile ← calls useUser() directly
//               └─ UserGreeting ← calls useUser() directly
// ============================================================

import React from "react";
import { UserProvider } from "./UserContext";
import Dashboard from "./Dashboard";

export default function AppWithContext() {
  return (
    <UserProvider>
      <div style={styles.app}>
        <h1>✅ With useContext (No Prop Drilling)</h1>
        <p style={styles.note}>
          The <code>user</code> object and actions live in{" "}
          <strong>UserContext</strong>. Any component that needs them calls{" "}
          <code>useUser()</code> — no props threaded through intermediaries!
        </p>

        {/* 👇 Dashboard receives ZERO user-related props */}
        <Dashboard />
      </div>
    </UserProvider>
  );
}

const styles = {
  app: {
    fontFamily: "sans-serif",
    maxWidth: 700,
    margin: "2rem auto",
    padding: "1rem",
  },
  note: {
    background: "#d4edda",
    padding: "0.75rem",
    borderRadius: 6,
    border: "1px solid #28a745",
  },
};
