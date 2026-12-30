
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useTheme } from "./hooks/useTheme";
import AppLayout from "./components/layout/AppLayout";

import DashboardPage from "./pages/DashboardPage";
import CompendiumPage from "./pages/CompendiumPage";
import CharactersPage from "./pages/CharactersPage";
import CampaignsPage from "./pages/CampaignsPage";
import NotesPage from "./pages/NotesPage";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <AppLayout
              theme={theme}
              toggleTheme={toggleTheme}
            />
          }
        >
          <Route path="/" element={<DashboardPage />} />
          <Route path="/compendium" element={<CompendiumPage />} />
          <Route path="/characters" element={<CharactersPage />} />
          <Route path="/campaigns" element={<CampaignsPage />} />
          <Route path="/notes" element={<NotesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
