import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Edit3,
  Trash2,
  Flame,
  Eye,
  Sparkles,
  Swords,
  FlaskConical,
  Shield,
  MapPin,
} from "lucide-react";

import { mockCompendiumData } from "../data/mockCompendiumData";
import "./Compendium.css";

const icons = {
  flame: Flame,
  eye: Eye,
  sparkles: Sparkles,
  swords: Swords,
  "flask-conical": FlaskConical,
  shield: Shield,
  "map-pin": MapPin,
};

export default function EntryDetailPage() {
  const { entryId } = useParams();
  const navigate = useNavigate();

  const entry = mockCompendiumData.find(
    (item) => item.id === entryId
  );

  if (!entry) {
    return (
      <div className="compendium-empty">
        <h2>Entry Not Found</h2>
        <p>This entry does not exist in the sample data.</p>

        <button onClick={() => navigate("/compendium")}>
          Back to Compendium
        </button>
      </div>
    );
  }

  const Icon = icons[entry.icon] || Sparkles;

  return (
    <div className="entry-detail-page">
      <button
        className="detail-back-button"
        onClick={() => navigate("/compendium")}
      >
        <ArrowLeft size={18} />
        Back to Compendium
      </button>

      <div className="detail-layout">
        <div>
          <div className={`detail-art entry-art-${entry.color}`}>
            <Icon size={100} />
            <span>{entry.category}</span>
          </div>
        </div>

        <div className="detail-main">
          <span className="compendium-eyebrow">
            {entry.category.toUpperCase()} · D&D 5e ({entry.edition})
          </span>

          <h1>{entry.name}</h1>
          <p className="detail-subtitle">{entry.subtitle}</p>

          <span className="preview-rarity">{entry.rarity}</span>

          <div className="detail-actions">
            <button
              onClick={() =>
                alert("Favorite storage will be available later.")
              }
            >
              <Heart size={17} />
              Favorite
            </button>

            <button
              onClick={() =>
                alert("Entry editor will be available later.")
              }
            >
              <Edit3 size={17} />
              Edit
            </button>

            <button
              onClick={() =>
                alert("Delete functionality will be available later.")
              }
            >
              <Trash2 size={17} />
              Delete
            </button>
          </div>

          <section className="detail-section">
            <h2>Description</h2>
            <p>{entry.description}</p>
          </section>

          <section className="detail-section">
            <h2>Properties</h2>

            <div className="detail-property">
              <span>Category</span>
              <strong>{entry.category}</strong>
            </div>

            <div className="detail-property">
              <span>Edition</span>
              <strong>D&D 5e ({entry.edition})</strong>
            </div>

            <div className="detail-property">
              <span>Type / Level</span>
              <strong>{entry.subtitle}</strong>
            </div>

            <div className="detail-property">
              <span>Rarity</span>
              <strong>{entry.rarity}</strong>
            </div>
          </section>

          <section className="detail-section">
            <h2>Tags</h2>

            <div className="entry-tags">
              {entry.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2>Related Entries</h2>
            <p className="detail-muted">
              Entry relationships will be available when the
              Relations Engine is implemented.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}