
import { Sun, Moon, Search } from "lucide-react";

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="app-header">
      <div className="header-search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search compendium"
        />
      </div>

      <button
        className="theme-button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
}
