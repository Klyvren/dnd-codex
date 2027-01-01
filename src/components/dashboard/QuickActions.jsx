import {
  Plus,
  BookOpen,
  Users,
  Map,
  FileText,
} from "lucide-react";

const actions = [
  { label: "Add Entry", icon: BookOpen },
  { label: "New Character", icon: Users },
  { label: "New Campaign", icon: Map },
  { label: "New Note", icon: FileText },
];

export default function QuickActions({ onAction }) {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <h2>Quick Actions</h2>
          <p>What would you like to create?</p>
        </div>
      </div>

      <div className="quick-actions-grid">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              className="quick-action-button"
              key={action.label}
              onClick={() => onAction(action.label)}
            >
              <Icon size={19} />
              <span>{action.label}</span>
              <Plus size={16} className="action-plus" />
            </button>
          );
        })}
      </div>
    </section>
  );
}