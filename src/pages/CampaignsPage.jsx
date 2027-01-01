
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  BookOpen,
  ScrollText,
  Map,
  Users,
  CalendarDays,
  Compass,
  Sparkles,
  ChevronRight,
  Swords,
} from "lucide-react";

import "./Campaigns.css";

export default function CampaignsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState("");

  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2500);
  };

  const handleCreate = () => {
    showNotification("Campaign creation will be available soon!");
  };

  return (
    <div className="campaigns-page">
      <header className="campaigns-header">
        <div>
          <span className="campaigns-eyebrow">
            Stories & Adventures
          </span>

          <h1>Campaigns</h1>

          <p>
            Keep track of your worlds, adventures, sessions,
            and the stories that unfold along the way.
          </p>
        </div>

        <button
          className="campaigns-create-button"
          onClick={handleCreate}
        >
          <Plus size={18} />
          <span>New Campaign</span>
        </button>
      </header>

      <section className="campaigns-overview">
        <div className="campaigns-overview-item">
          <BookOpen size={17} />
          <div>
            <strong>0</strong>
            <span>Campaigns</span>
          </div>
        </div>

        <div className="campaigns-overview-item">
          <Users size={17} />
          <div>
            <strong>0</strong>
            <span>Characters</span>
          </div>
        </div>

        <div className="campaigns-overview-item">
          <CalendarDays size={17} />
          <div>
            <strong>0</strong>
            <span>Sessions</span>
          </div>
        </div>
      </section>

      <section className="campaigns-main-section">
        <div className="campaigns-section-header">
          <div>
            <span className="campaigns-section-eyebrow">
              Your Adventures
            </span>
            <h2>Campaign Library</h2>
          </div>

          <span className="campaigns-count">
            0 campaigns
          </span>
        </div>

        <label className="campaigns-search">
          <Search size={16} />

          <input
            type="search"
            placeholder="Search campaigns..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <div className="campaigns-empty">
          <div className="campaigns-empty-art">
            <div className="campaigns-empty-landscape">
              <Compass size={36} strokeWidth={1.1} />
            </div>

            <Sparkles className="campaigns-sparkle-one" size={17} />
            <Sparkles className="campaigns-sparkle-two" size={12} />
          </div>

          <span className="campaigns-empty-eyebrow">
            A world waiting to be explored
          </span>

          <h3>Your next adventure starts here</h3>

          <p>
            Create a campaign to organize your party, record
            sessions, collect quests, and document the world
            of your adventure.
          </p>

          <button
            className="campaigns-empty-button"
            onClick={handleCreate}
          >
            <Plus size={16} />
            Create your first campaign
          </button>
        </div>
      </section>

      <section className="campaigns-tools-section">
        <div className="campaigns-section-header">
          <div>
            <span className="campaigns-section-eyebrow">
              Campaign Resources
            </span>
            <h2>Adventure Toolkit</h2>
          </div>
        </div>

        <div className="campaigns-tool-list">
          <div className="campaigns-tool-item">
            <div className="campaigns-tool-icon">
              <ScrollText size={19} />
            </div>

            <div className="campaigns-tool-content">
              <h3>Session Journal</h3>
              <p>
                Record events, memorable moments, and the
                progress of your adventures.
              </p>
            </div>

            <span className="campaigns-tool-status">
              Coming soon
            </span>
          </div>

          <div className="campaigns-tool-item">
            <div className="campaigns-tool-icon">
              <Map size={19} />
            </div>

            <div className="campaigns-tool-content">
              <h3>World & Locations</h3>
              <p>
                Keep track of places, regions, settlements,
                and important discoveries.
              </p>
            </div>

            <span className="campaigns-tool-status">
              Coming soon
            </span>
          </div>

          <div className="campaigns-tool-item">
            <div className="campaigns-tool-icon">
              <Swords size={19} />
            </div>

            <div className="campaigns-tool-content">
              <h3>Quests & Encounters</h3>
              <p>
                Organize objectives, challenges, enemies,
                and important events.
              </p>
            </div>

            <span className="campaigns-tool-status">
              Coming soon
            </span>
          </div>
        </div>
      </section>

      {notification && (
        <div className="campaigns-toast">
          {notification}
        </div>
      )}
    </div>
  );
}
