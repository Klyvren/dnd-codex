import {
  X,
  Heart,
  ArrowUpRight,
  Flame,
  Eye,
  Sparkles,
  Swords,
  FlaskConical,
  Shield,
  MapPin,
} from "lucide-react";

const icons = {
  flame: Flame,
  eye: Eye,
  sparkles: Sparkles,
  swords: Swords,
  "flask-conical": FlaskConical,
  shield: Shield,
  "map-pin": MapPin,
};

export default function EntryPreview({
  entry,
  onClose,
  onFavorite,
  onViewDetails,
}) {
  if (!entry) return null;

  const Icon = icons[entry.icon] || Sparkles;

  return (
    <div className="preview-backdrop" onClick={onClose}>
      <aside
        className="entry-preview"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="preview-header">
          <span>ENTRY PREVIEW</span>

          <button onClick={onClose} aria-label="Close preview">
            <X size={20} />
          </button>
        </div>

        <div className={`preview-art entry-art-${entry.color}`}>
          <Icon size={76} />
          <span>{entry.category}</span>
        </div>

        <div className="preview-body">
          <div className="preview-category">
            {entry.category} · D&D 5e ({entry.edition})
          </div>

          <h2>{entry.name}</h2>
          <p className="preview-subtitle">{entry.subtitle}</p>

          <div className="preview-rarity">
            {entry.rarity}
          </div>

          <div className="preview-divider" />

          <h3>Description</h3>
          <p className="preview-description">
            {entry.description}
          </p>

          <h3>Tags</h3>
          <div className="entry-tags">
            {entry.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="preview-actions">
            <button
              className="preview-favorite"
              onClick={() => onFavorite(entry.id)}
            >
              <Heart
                size={17}
                fill={entry.favorite ? "currentColor" : "none"}
              />
              {entry.favorite ? "Favorited" : "Add Favorite"}
            </button>

            <button
              className="preview-details"
              onClick={() => onViewDetails(entry)}
            >
              View Full Details
              <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}