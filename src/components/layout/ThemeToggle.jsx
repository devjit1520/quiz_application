import { FaMoon, FaSun } from "react-icons/fa";

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="
        p-3
        rounded-full
        bg-slate-800
        border border-slate-700
        hover:scale-110
        transition-all
        duration-300
        shadow-lg
      "
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default ThemeToggle;