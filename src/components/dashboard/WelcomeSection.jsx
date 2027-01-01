import { Sparkles } from "lucide-react";

export default function WelcomeSection() {
  return (
    <section className="welcome-section">
      <div>
        <span className="welcome-label">
          <Sparkles size={14} /> YOUR ADVENTURE LIBRARY
        </span>

        <h1>Welcome, Adventurer!</h1>

        <p>
          Your knowledge, adventures, and discoveries
          are waiting to be explored.
        </p>

        <div className="welcome-editions">
          <span>D&D 5e (2014)</span>
          <span>D&D 5e (2024)</span>
        </div>
      </div>

      <div className="welcome-decoration">
        <Sparkles size={72} strokeWidth={1} />
      </div>
    </section>
  );
}