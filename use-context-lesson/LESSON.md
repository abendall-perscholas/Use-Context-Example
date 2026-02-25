# React `useContext` Lesson — User Object Example

## 📚 Overview

This lesson teaches **React's `useContext` hook** by building the same UI **two ways**:

| Approach | Folder | Key Pain / Benefit |
|---|---|---|
| **❌ Without** `useContext` | `src/examples/WithoutContext/` | Every intermediate component must accept and forward `user` props — **prop drilling** |
| **✅ With** `useContext` | `src/examples/WithContext/` | Only the components that **need** the user call `useUser()` — zero prop drilling |

Both versions render an identical component tree:

```
App
 └─ Dashboard
     ├─ Navbar          ← shows user name + Logout
     └─ Sidebar
         └─ UserProfile ← shows avatar, email, role
             └─ UserGreeting  ← "Welcome back, Jane!"
```

---

## 🚀 Quick Start

```bash
cd use-context-lesson
npm start
```

Use the toggle buttons at the top to switch between the two examples.

---

## 🧠 Key Concepts

### 1. The Problem — Prop Drilling

When data must travel many levels deep, **every component in the chain** must declare the prop — even if it never uses it.

```jsx
// Dashboard doesn't USE user — it just passes it through 😩
function Dashboard({ user, handleLogout }) {
  return <Sidebar user={user} handleLogout={handleLogout} />;
}
```

**Why it's bad:**
- Makes intermediate components harder to read and maintain.
- Renaming or reshaping the `user` object means editing _every_ file in the chain.
- Makes refactoring painful — adding one new field touches 5 files instead of 1.

---

### 2. The Solution — `useContext`

React Context lets you **broadcast** data to any descendant without explicit props.

#### Three Steps

```
┌─────────────────────────────────┐
│  1.  createContext()            │  ← Create it
│  2.  <Context.Provider value={}>│  ← Provide it (wrap the tree)
│  3.  useContext(Context)        │  ← Consume it (any descendant)
└─────────────────────────────────┘
```

#### Step 1 — Create

```jsx
import { createContext } from "react";
const UserContext = createContext(null);
```

#### Step 2 — Provide

```jsx
// Wrap ANY part of the tree that should access the user
<UserContext.Provider value={{ user, handleLogout, handleLogin }}>
  {children}
</UserContext.Provider>
```

#### Step 3 — Consume

```jsx
import { useContext } from "react";

function Navbar() {
  const { user, handleLogout } = useContext(UserContext);
  // 🎉 No props needed!
}
```

---

### 3. Best Practice — Custom Hook

Instead of exporting `UserContext` and making every consumer import **both** `UserContext` + `useContext`, export a **custom hook**:

```jsx
// UserContext.jsx
export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be inside <UserProvider>");
  return ctx;
}
```

Now consumers just write:

```jsx
const { user } = useUser();  // clean, one import
```

---

## 🗂 File-by-File Comparison

### WITHOUT useContext (Prop Drilling)

| File | Receives `user` prop? | Actually uses it? |
|---|---|---|
| `App.jsx` | Owns state | ✅ Yes (creates it) |
| `Dashboard.jsx` | ✅ Yes | ❌ No — just forwards |
| `Navbar.jsx` | ✅ Yes | ✅ Yes |
| `Sidebar.jsx` | ✅ Yes | ❌ No — just forwards |
| `UserProfile.jsx` | ✅ Yes | ✅ Yes |
| `UserGreeting.jsx` | ✅ Yes | ✅ Yes |

> **4 out of 5** child components receive the prop, but **only 3 actually use it**.

### WITH useContext

| File | Receives `user` prop? | Calls `useUser()`? |
|---|---|---|
| `App.jsx` | — | — (wraps tree in `<UserProvider>`) |
| `UserContext.jsx` | — | — (owns state + provides it) |
| `Dashboard.jsx` | ❌ No | ❌ No |
| `Navbar.jsx` | ❌ No | ✅ Yes |
| `Sidebar.jsx` | ❌ No | ❌ No |
| `UserProfile.jsx` | ❌ No | ✅ Yes |
| `UserGreeting.jsx` | ❌ No | ✅ Yes |

> **Zero prop drilling.** Only the 3 components that need the data call `useUser()`.

---

## 💬 Discussion Questions for Students

1. What happens if you forget to wrap the tree in `<UserProvider>`?  
   _(Answer: `useUser()` throws an error — that's why the guard in the custom hook is important.)_

2. If the user state updates (e.g., logout), which components re-render?  
   _(Answer: Every component that calls `useUser()` — Navbar, UserProfile, UserGreeting.)_

3. When would you **not** want to use Context?  
   _(Answer: For data only used by a direct child — props are simpler. Context is best for "global-ish" data like auth, theme, or locale.)_

4. How is Context different from a state management library like Redux?  
   _(Answer: Context is built into React and great for low-frequency updates. Redux/Zustand add middleware, devtools, and are optimized for high-frequency, complex state.)_

---

## 📖 Further Reading

- [React Docs — useContext](https://react.dev/reference/react/useContext)
- [React Docs — Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context)
- [Kent C. Dodds — How to use React Context effectively](https://kentcdodds.com/blog/how-to-use-react-context-effectively)

---

## 🏗 Project Structure

```
src/
├── App.js                          ← Toggle between examples
├── examples/
│   ├── WithoutContext/              ← ❌ Prop Drilling version
│   │   ├── App.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── UserProfile.jsx
│   │   └── UserGreeting.jsx
│   └── WithContext/                 ← ✅ useContext version
│       ├── UserContext.jsx          ← createContext + Provider + useUser hook
│       ├── App.jsx
│       ├── Dashboard.jsx
│       ├── Navbar.jsx
│       ├── Sidebar.jsx
│       ├── UserProfile.jsx
│       └── UserGreeting.jsx
```
