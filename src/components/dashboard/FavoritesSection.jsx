import { Star, ArrowRight } from "lucide-react";

export default function FavoritesSection({ data, onOpen }) {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <h2>Your Favorites</h2>
          <p>Quick access to saved entries</p>
        </div>

        <button
          className="text-button"
          onClick={() => onOpen("Favorites")}
        >
          View All <ArrowRight size={15} />
        </button>
      </div>

      <div className="favorites-grid">
        {data.map((item) => (
          <button
            className="favorite-card"
            key={item.id}
            onClick={() => onOpen(item.name)}
          >
            <Star size={17} />
            <strong>{item.name}</strong>
            <span>{item.category}</span>
          </button>
        ))}
      </div>
    </section>
  );
}