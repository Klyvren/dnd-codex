
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import BottomNav from "./BottomNav";
import Header from "./Header";

export default function AppLayout({ theme, toggleTheme }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main className="main-content">
          <Outlet />
        </main>
      </div>

      <BottomNav />
    </div>
  );
}
