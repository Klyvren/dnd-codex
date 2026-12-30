
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ScrollText,
  NotebookPen,
} from "lucide-react";

const navigation = [
  { label: "Home", path: "/", icon: LayoutDashboard },
  { label: "Library", path: "/compendium", icon: BookOpen },
  { label: "Characters", path: "/characters", icon: Users },
  { label: "Campaigns", path: "/campaigns", icon: ScrollText },
  { label: "Notes", path: "/notes", icon: NotebookPen },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {navigation.map(({ label, path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === "/"}
          className={({ isActive }) =>
            `bottom-nav-item ${isActive ? "active" : ""}`
          }
        >
          <Icon size={21} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
