import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const isDark = theme === "dark";

  return (
    <div className="card">
      <div className="card-header">
        <div className="icon">🎨</div>

        <div>
          <p className="label">GLOBAL SETTINGS</p>
          <h2>App Theme</h2>
        </div>
      </div>

      <div className="theme-content">
        <div>
          <p>Ubah tampilan aplikasi sesuai keinginan.</p>

          <strong>
            {isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </strong>
        </div>

        <button
          className={isDark ? "theme-toggle active" : "theme-toggle"}
          onClick={toggleTheme}
        >
          <span></span>
        </button>
      </div>
    </div>
  );
}

export default ThemeComponent;