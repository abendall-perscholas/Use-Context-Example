# Prop Drilling vs useContext — Visual Comparison

## ❌ Without useContext — Prop Drilling

> Every component in the chain must accept and forward the `user` prop — even if it never uses it.
>
> 🟥 Red = receives prop but doesn't use it &nbsp;&nbsp; 🟩 Green = actually uses it &nbsp;&nbsp; 🟨 Yellow = owns state

```mermaid
---
title: "❌ Without useContext — Prop Drilling"
---
flowchart TD
    A["🏠 App\n(owns user state)"]
    B["📊 Dashboard\n⚠️ receives user prop\n❌ doesn't use it"]
    C["🧭 Navbar\n⚠️ receives user prop\n✅ uses it"]
    D["📁 Sidebar\n⚠️ receives user prop\n❌ doesn't use it"]
    E["👤 UserProfile\n⚠️ receives user prop\n✅ uses it"]
    F["🎉 UserGreeting\n⚠️ receives user prop\n✅ uses it"]

    A -- "user, handleLogout, handleLogin" --> B
    B -- "user, handleLogout, handleLogin" --> C
    B -- "user" --> D
    D -- "user" --> E
    E -- "user" --> F

    style A fill:#fff3cd,stroke:#ffc107,color:#000
    style B fill:#f8d7da,stroke:#dc3545,color:#000
    style C fill:#d4edda,stroke:#28a745,color:#000
    style D fill:#f8d7da,stroke:#dc3545,color:#000
    style E fill:#d4edda,stroke:#28a745,color:#000
    style F fill:#d4edda,stroke:#28a745,color:#000
```

**The problem:** Dashboard and Sidebar are just "middlemen" — they accept `user` only to pass it down. If the user object shape changes, you must update **every file in the chain**.

---

## ✅ With useContext — No Prop Drilling

> The `UserProvider` broadcasts state via Context. Only the components that **need** the data call `useUser()` — intermediaries are untouched.
>
> 🟦 Blue = Provider &nbsp;&nbsp; ⬜ Gray = doesn't touch user at all &nbsp;&nbsp; 🟩 Green = calls useUser()

```mermaid
---
title: "✅ With useContext — No Prop Drilling"
---
flowchart TD
    P["🔑 UserProvider\n(owns user state via Context)"]
    A["🏠 App\nwraps tree in UserProvider"]
    B["📊 Dashboard\n✅ no props received"]
    C["🧭 Navbar\n✅ calls useUser()"]
    D["📁 Sidebar\n✅ no props received"]
    E["👤 UserProfile\n✅ calls useUser()"]
    F["🎉 UserGreeting\n✅ calls useUser()"]

    P -. "context broadcasts to all" .-> C
    P -. "context broadcasts to all" .-> E
    P -. "context broadcasts to all" .-> F

    A --> B
    B --> C
    B --> D
    D --> E
    E --> F

    style P fill:#cce5ff,stroke:#007bff,color:#000
    style A fill:#fff3cd,stroke:#ffc107,color:#000
    style B fill:#e2e3e5,stroke:#6c757d,color:#000
    style C fill:#d4edda,stroke:#28a745,color:#000
    style D fill:#e2e3e5,stroke:#6c757d,color:#000
    style E fill:#d4edda,stroke:#28a745,color:#000
    style F fill:#d4edda,stroke:#28a745,color:#000
```

**The win:** Dashboard and Sidebar have **zero knowledge** of the user object. The dashed lines show that Context delivers data directly to consumers — skipping every intermediary.

---

## Side-by-Side Summary

| | Prop Drilling | useContext |
|---|---|---|
| **Dashboard** | Receives & forwards `user` | No props at all |
| **Sidebar** | Receives & forwards `user` | No props at all |
| **Navbar** | Receives `user` as prop | Calls `useUser()` |
| **UserProfile** | Receives `user` as prop | Calls `useUser()` |
| **UserGreeting** | Receives `user` as prop | Calls `useUser()` |
| **Files touched to add a field** | 6 files | 1 file (UserContext) |
