import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { mockDashboardData } from "../data/mockDashboardData";

import WelcomeSection from "../components/dashboard/WelcomeSection";
import CollectionOverview from "../components/dashboard/CollectionOverview";
import QuickActions from "../components/dashboard/QuickActions";
import RecentlyUpdated from "../components/dashboard/RecentlyUpdated";
import FavoritesSection from "../components/dashboard/FavoritesSection";
import QuickAccess from "../components/dashboard/QuickAccess";

import "./Dashboard.css";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [notification, setNotification] = useState("");

  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2500);
  };

  const handleAction = (action) => {
    showNotification(`${action} will be available soon!`);
  };

  const handleOpen = (item) => {
    if (
      item === "Compendium" ||
      item === "Favorites" ||
      mockDashboardData.categories.some(
        (category) => category.name === item
      )
    ) {
      navigate("/compendium");
      return;
    }

    showNotification(`${item} detail will be available soon!`);
  };

  return (
    <div className="dashboard-page">
      <WelcomeSection />

      <CollectionOverview
        data={mockDashboardData.overview}
      />

      <QuickActions onAction={handleAction} />

      <QuickAccess
        data={mockDashboardData.categories}
        onOpen={handleOpen}
      />

      <div className="dashboard-columns">
        <RecentlyUpdated
          data={mockDashboardData.recentEntries}
          onOpen={handleOpen}
        />

        <FavoritesSection
          data={mockDashboardData.favorites}
          onOpen={handleOpen}
        />
      </div>

      {notification && (
        <div className="dashboard-toast">
          {notification}
        </div>
      )}
    </div>
  );
}