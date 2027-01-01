
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useTheme } from "./hooks/useTheme";
import AppLayout from "./components/layout/AppLayout";

import DashboardPage from "./pages/DashboardPage";
import CompendiumPage from "./pages/CompendiumPage";
import CharactersPage from "./pages/CharactersPage";
import CampaignsPage from "./pages/CampaignsPage";
import NotesPage from "./pages/NotesPage";
import SettingsPage from "./pages/SettingsPage";
import EntryDetailPage from "./pages/EntryDetailPage";

export default function App() {
  const themeSettings = useTheme();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <AppLayout
              theme={themeSettings.theme}
              toggleTheme={themeSettings.toggleTheme}
            />
          }
        >
          <Route path="/" element={<DashboardPage />} />
          <Route path="/compendium" element={<CompendiumPage />} />
          <Route path="/compendium/:entryId" element={<EntryDetailPage />} />
          <Route path="/characters" element={<CharactersPage />} />
          <Route path="/campaigns" element={<CampaignsPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route
            path="/settings"
            element={
              <SettingsPage {...themeSettings} />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
