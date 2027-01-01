import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  FileText,
  FolderOpen,
  Link2,
  Plus,
  ArrowUpRight,
  Feather,
  Sparkles,
  Library,
} from "lucide-react";
import "./Notes.css";

const knowledgeSections = [
  {
    icon: BookOpen,
    title: "Campaign Lore",
    description: "Cerita, sejarah, dan informasi dunia campaign.",
    label: "Worldbuilding",
  },
  {
    icon: FileText,
    title: "Session Notes",
    description: "Catatan petualangan dan rangkuman setiap sesi.",
    label: "Adventures",
  },
  {
    icon: Link2,
    title: "Research & Ideas",
    description: "Ide, referensi, dan hubungan antar informasi.",
    label: "Knowledge",
  },
];

export default function NotesPage() {
  const navigate = useNavigate();
  const [notification, setNotification] = useState("");

  const showNotification = (message) => {
    setNotification(message);

    window.clearTimeout(showNotification.timeout);
    showNotification.timeout = window.setTimeout(() => {
      setNotification("");
    }, 2800);
  };

  const handleCreateNote = () => {
    showNotification("Note editor will be available soon.");
  };

  return (
    <main className="notes-page">
      <section className="notes-intro">
        <div className="notes-intro-content">
          <div className="notes-eyebrow">
            <Feather size={14} />
            <span>PERSONAL KNOWLEDGE BASE</span>
          </div>

          <h1>
            Your thoughts,
            <br />
            <em>well preserved.</em>
          </h1>

          <p>
            A quiet place for your campaign lore, session journals,
            discoveries, and everything worth remembering.
          </p>

          <div className="notes-intro-actions">
            <button
              className="notes-primary-button"
              onClick={handleCreateNote}
            >
              <Plus size={18} />
              Create a note
            </button>

            <button
              className="notes-text-button"
              onClick={() => navigate("/compendium")}
            >
              Explore Compendium
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="notes-intro-decoration" aria-hidden="true">
          <div className="notes-decoration-ring notes-ring-one" />
          <div className="notes-decoration-ring notes-ring-two" />
          <div className="notes-decoration-center">
            <BookOpen size={34} strokeWidth={1.1} />
          </div>
          <Sparkles className="notes-decoration-sparkle" size={19} />
        </div>
      </section>

      <section className="notes-overview">
        <div className="notes-overview-heading">
          <span className="notes-section-label">YOUR LIBRARY</span>
          <span className="notes-overview-caption">
            A growing collection of knowledge
          </span>
        </div>

        <div className="notes-overview-stats">
          <div className="notes-stat">
            <span className="notes-stat-value">00</span>
            <span className="notes-stat-label">Total notes</span>
          </div>

          <div className="notes-stat">
            <span className="notes-stat-value">00</span>
            <span className="notes-stat-label">Collections</span>
          </div>

          <div className="notes-stat">
            <span className="notes-stat-value">00</span>
            <span className="notes-stat-label">Linked entries</span>
          </div>
        </div>
      </section>

      <section className="notes-library-section">
        <div className="notes-section-heading">
          <div>
            <span className="notes-section-label">START ORGANIZING</span>
            <h2>Knowledge spaces</h2>
          </div>

          <span className="notes-section-count">03 CONCEPTS</span>
        </div>

        <div className="notes-knowledge-list">
          {knowledgeSections.map((section, index) => {
            const Icon = section.icon;

            return (
              <article className="notes-knowledge-item" key={section.title}>
                <div className="notes-knowledge-number">
                  0{index + 1}
                </div>

                <div className="notes-knowledge-icon">
                  <Icon size={21} strokeWidth={1.5} />
                </div>

                <div className="notes-knowledge-content">
                  <span className="notes-knowledge-label">
                    {section.label}
                  </span>
                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                </div>

                <div className="notes-knowledge-status">
                  <span>Coming soon</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="notes-recent-section">
        <div className="notes-section-heading">
          <div>
            <span className="notes-section-label">YOUR WORKSPACE</span>
            <h2>Recent notes</h2>
          </div>

          <span className="notes-section-count">NO ENTRIES</span>
        </div>

        <div className="notes-empty-state">
          <div className="notes-empty-icon">
            <FolderOpen size={25} strokeWidth={1.3} />
          </div>

          <h3>Your library is waiting.</h3>

          <p>
            Your notes will appear here. Start collecting ideas,
            documenting adventures, and building your own knowledge base.
          </p>

          <button
            className="notes-empty-button"
            onClick={handleCreateNote}
          >
            <Plus size={15} />
            Write your first note
          </button>
        </div>
      </section>

      {notification && (
        <div className="notes-toast">
          {notification}
        </div>
      )}
    </main>
  );
}