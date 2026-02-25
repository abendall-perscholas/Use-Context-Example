import React, { useState } from "react";
import AppWithoutContext from "./examples/WithoutContext/App";
import AppWithContext from "./examples/WithContext/App";

function App() {
  const [view, setView] = useState("without"); // "without" | "with"

  return (
    <div style={{ fontFamily: "sans-serif", padding: "1rem" }}>
      <div style={styles.toggle}>
        <button
          onClick={() => setView("without")}
          style={view === "without" ? styles.activeBtn : styles.btn}
        >
          ❌ Without useContext
        </button>
        <button
          onClick={() => setView("with")}
          style={view === "with" ? styles.activeBtn : styles.btn}
        >
          ✅ With useContext
        </button>
      </div>

      {view === "without" ? <AppWithoutContext /> : <AppWithContext />}
    </div>
  );
}

const styles = {
  toggle: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginBottom: "1rem",
  },
  btn: {
    padding: "0.75rem 1.5rem",
    fontSize: "1rem",
    border: "2px solid #6c757d",
    borderRadius: 8,
    background: "#fff",
    cursor: "pointer",
  },
  activeBtn: {
    padding: "0.75rem 1.5rem",
    fontSize: "1rem",
    border: "2px solid #007bff",
    borderRadius: 8,
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },
};

export default App;
