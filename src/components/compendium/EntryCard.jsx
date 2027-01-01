import {
  Flame,
  Eye,
  Sparkles,
  Swords,
  FlaskConical,
  Shield,
  MapPin,
  Heart,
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

export default function EntryCard({
  entry,
  view,
  onOpen,
  onFavorite,
}) {
  const Icon = icons[entry.icon] || Sparkles;

  return (
    <article
      className={`entry-card ${view === "list" ? "list-view" : ""}`}
    >
      <button
        className={`entry-art entry-art-${entry.color}`}
        onClick={() => onOpen(entry)}
        aria-label={`Open ${entry.name}`}
      >
        <Icon size={view === "list" ? 34 : 54} />
        <span>{entry.category}</span>
      </button>

      <div className="entry-card-content">
        <div className="entry-card-top">
          <span className="entry-rarity">{entry.rarity}</span>

          <button
            className={`favorite-toggle ${entry.favorite ? "active" : ""}`}
            onClick={() => onFavorite(entry.id)}
            aria-label="Toggle favorite"
          >
            <Heart
              size={17}
              fill={entry.favorite ? "currentColor" : "none"}
            />
          </button>
        </div>

        <button
          className="entry-name-button"
          onClick={() => onOpen(entry)}
        >
          <h3>{entry.name}</h3>
        </button>

        <span className="entry-subtitle">{entry.subtitle}</span>

        <p>{entry.description}</p>

        <div className="entry-tags">
          {entry.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}