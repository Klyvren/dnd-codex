import {
  Skull,
  WandSparkles,
  Gem,
  Swords,
  Shield,
  MapPin,
  ArrowRight,
} from "lucide-react";

const icons = {
  skull: Skull,
  "wand-sparkles": WandSparkles,
  gem: Gem,
  swords: Swords,
  shield: Shield,
  "map-pin": MapPin,
};

export default function QuickAccess({ data, onOpen }) {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <h2>Explore Compendium</h2>
          <p>Quick access to your categories</p>
        </div>

        <button
          className="text-button"
          onClick={() => onOpen("Compendium")}
        >
          Explore All <ArrowRight size={15} />
        </button>
      </div>

      <div className="category-grid">
        {data.map((category) => {
          const Icon = icons[category.icon];

          return (
            <button
              className="category-card"
              key={category.name}
              onClick={() => onOpen(category.name)}
            >
              <Icon size={23} />
              <strong>{category.name}</strong>
              <span>{category.count} entries</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}