import {
  BookOpen,
  Users,
  Map,
  Star,
} from "lucide-react";

const icons = {
  "book-open": BookOpen,
  users: Users,
  map: Map,
  star: Star,
};

export default function CollectionOverview({ data }) {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <h2>Your Collection</h2>
          <p>An overview of your library</p>
        </div>
      </div>

      <div className="overview-grid">
        {data.map((item) => {
          const Icon = icons[item.icon];

          return (
            <div className="overview-card" key={item.label}>
              <div className="overview-icon">
                <Icon size={21} />
              </div>

              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          );
        })}
      </div>
    </section>
  );
}