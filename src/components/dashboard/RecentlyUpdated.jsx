import {
  Flame,
  WandSparkles,
  Swords,
  ArrowRight,
} from "lucide-react";

const icons = {
  flame: Flame,
  "wand-sparkles": WandSparkles,
  swords: Swords,
};

export default function RecentlyUpdated({ data, onOpen }) {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <h2>Recently Updated</h2>
          <p>Your latest discoveries</p>
        </div>

        <button
          className="text-button"
          onClick={() => onOpen("Compendium")}
        >
          View All <ArrowRight size={15} />
        </button>
      </div>

      <div className="recent-list">
        {data.map((entry) => {
          const Icon = icons[entry.icon] || Flame;

          return (
            <button
              className="recent-card"
              key={entry.id}
              onClick={() => onOpen(entry.name)}
            >
              <div className="recent-icon">
                <Icon size={22} />
              </div>

              <div className="recent-info">
                <strong>{entry.name}</strong>
                <span>{entry.category} · {entry.updated}</span>
                <p>{entry.description}</p>
              </div>

              <ArrowRight size={17} className="recent-arrow" />
            </button>
          );
        })}
      </div>
    </section>
  );
}