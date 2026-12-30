
import { Sun, Moon, Search, Settings } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="app-header">
      <div className="header-search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search your compendium..."
        />
      </div>

      <div className="header-actions">
        <Link
          to="/settings"
          className="theme-button"
          aria-label="Open settings"
        >
          <Settings size={20} />
        </Link>

        <button
          className="theme-button"
          onClick={toggleTheme}
          aria-label="Toggle appearance"
        >
          {theme === "dark" ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </button>
      </div>
    </header>
  );
}
