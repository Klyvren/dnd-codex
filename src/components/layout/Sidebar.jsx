
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ScrollText,
  NotebookPen,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Compendium", path: "/compendium", icon: BookOpen },
  { label: "Characters", path: "/characters", icon: Users },
  { label: "Campaigns", path: "/campaigns", icon: ScrollText },
  { label: "Notes", path: "/notes", icon: NotebookPen },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">⚔</span>
        <span>D&D Compendium</span>
      </div>

      <nav className="sidebar-nav">
        {navigation.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span>Personal D&D Library</span>
        <small>Version 0.1.0</small>
      </div>
    </aside>
  );
}
