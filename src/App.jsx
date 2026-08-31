import { useContext } from "react";

import {
  ThemeContext,
  ThemeProvider
} from "./context/ThemeContext";

import {
  UserProvider
} from "./context/UserContext";

import {
  CounterProvider
} from "./context/CounterContext";

import ThemeComponent from "./components/ThemeComponent";
import UserProfile from "./components/UserProfile";
import CounterComponent from "./components/CounterComponent";

import "./App.css";

function Dashboard() {
  const { theme } = useContext(ThemeContext);

  return (
    <main className={theme === "dark" ? "app dark" : "app light"}>
      <div className="container">

        <header className="hero">
          <span className="badge">
            ⚛ React + Vite
          </span>

          <h1>
            Context API
            <span> Dashboard</span>
          </h1>

          <p>
            Implementasi State Management menggunakan
            Context API dan useReducer.
          </p>
        </header>

        <section className="dashboard">
          <ThemeComponent />
          <UserProfile />
          <CounterComponent />
        </section>

        <footer>
          Made with React ⚛
        </footer>

      </div>
    </main>
  );
}

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <CounterProvider>
          <Dashboard />
        </CounterProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;