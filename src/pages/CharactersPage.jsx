
import { useState } from "react";
import {
  Plus,
  Search,
  Users,
  Shield,
  Swords,
  Sparkles,
  BookOpen,
  ChevronRight,
} from "lucide-react";

import "./Characters.css";

export default function CharactersPage() {
  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState("");

  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2500);
  };

  const handleCreate = () => {
    showNotification("Character creation will be available soon!");
  };

  return (
    <div className="characters-page">
      <header className="characters-header">
        <div>
          <span className="characters-eyebrow">
            Your Adventurers
          </span>

          <h1>Characters</h1>

          <p>
            Create, manage, and follow the stories of your
            adventurers.
          </p>
        </div>

        <button
          className="characters-create-button"
          onClick={handleCreate}
        >
          <Plus size={18} />
          <span>New Character</span>
        </button>
      </header>

      <section className="characters-overview">
        <div className="characters-overview-item">
          <Users size={17} />
          <div>
            <strong>0</strong>
            <span>Characters</span>
          </div>
        </div>

        <div className="characters-overview-item">
          <Shield size={17} />
          <div>
            <strong>0</strong>
            <span>Classes</span>
          </div>
        </div>

        <div className="characters-overview-item">
          <Swords size={17} />
          <div>
            <strong>0</strong>
            <span>Adventures</span>
          </div>
        </div>
      </section>

      <section className="characters-section">
        <div className="characters-section-header">
          <div>
            <span className="characters-section-eyebrow">
              Character Collection
            </span>
            <h2>Your Party</h2>
          </div>

          <span className="characters-count">
            0 characters
          </span>
        </div>

        <div className="characters-toolbar">
          <label className="characters-search">
            <Search size={16} />

            <input
              type="search"
              placeholder="Search characters..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>

        <div className="characters-empty">
          <div className="characters-empty-art">
            <div className="characters-empty-circle">
              <Users size={34} strokeWidth={1.2} />
            </div>

            <Sparkles
              className="characters-sparkle characters-sparkle-one"
              size={17}
            />

            <Sparkles
              className="characters-sparkle characters-sparkle-two"
              size={12}
            />
          </div>

          <span className="characters-empty-eyebrow">
            The adventure begins here
          </span>

          <h3>No characters yet</h3>

          <p>
            Your next great adventurer is waiting to be created.
            Start with a new character and build their story.
          </p>

          <button
            className="characters-empty-button"
            onClick={handleCreate}
          >
            <Plus size={16} />
            Create your first character
          </button>
        </div>
      </section>

      {notification && (
        <div className="characters-toast">
          {notification}
        </div>
      )}
    </div>
  );
}
