import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Grid2X2,
  List,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { mockCompendiumData } from "../data/mockCompendiumData";
import EntryCard from "../components/compendium/EntryCard";
import EntryPreview from "../components/compendium/EntryPreview";

import "./Compendium.css";

const categories = [
  "All Entries",
  "Monsters",
  "Spells",
  "Items",
  "Classes",
  "Locations",
];

export default function CompendiumPage() {
  const navigate = useNavigate();

  const [entries, setEntries] = useState(mockCompendiumData);
  const [category, setCategory] = useState("All Entries");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("name");
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [notification, setNotification] = useState("");

  const filteredEntries = useMemo(() => {
    let result = [...entries];

    if (category !== "All Entries") {
      result = result.filter(
        (entry) => entry.category === category
      );
    }

    if (favoritesOnly) {
      result = result.filter((entry) => entry.favorite);
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((entry) =>
        [
          entry.name,
          entry.category,
          entry.description,
          entry.subtitle,
          ...entry.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "category") {
      result.sort((a, b) =>
        a.category.localeCompare(b.category)
      );
    }

    return result;
  }, [entries, category, favoritesOnly, search, sort]);

  const toggleFavorite = (id) => {
    setEntries((current) =>
      current.map((entry) =>
        entry.id === id
          ? { ...entry, favorite: !entry.favorite }
          : entry
      )
    );

    setSelectedEntry((current) =>
      current?.id === id
        ? { ...current, favorite: !current.favorite }
        : current
    );
  };

  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2500);
  };

  const openDetails = (entry) => {
    navigate(`/compendium/${entry.id}`);
  };

  return (
    <div className="compendium-page">
      <header className="compendium-header">
        <div>
          <span className="compendium-eyebrow">
            KNOWLEDGE ARCHIVE
          </span>

          <h1>Your Compendium</h1>

          <p>
            Explore, organize, and manage your D&D knowledge.
          </p>
        </div>

        <button
          className="compendium-add-button"
          onClick={() =>
            showNotification("Add Entry form will be available soon!")
          }
        >
          <Plus size={18} />
          Add Entry
        </button>
      </header>

      <section className="compendium-toolbar">
        <div className="compendium-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search entries, tags, descriptions..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button onClick={() => setSearch("")}>
              <X size={16} />
            </button>
          )}
        </div>

        <button
          className={`compendium-filter-button ${favoritesOnly ? "selected" : ""}`}
          onClick={() => setFavoritesOnly(!favoritesOnly)}
        >
          <SlidersHorizontal size={17} />
          Favorites
        </button>

        <button
          className="compendium-filter-button"
          onClick={() => setShowFilters(!showFilters)}
        >
          Sort
        </button>

        <div className="view-toggle">
          <button
            className={view === "grid" ? "active" : ""}
            onClick={() => setView("grid")}
            aria-label="Grid view"
          >
            <Grid2X2 size={18} />
          </button>

          <button
            className={view === "list" ? "active" : ""}
            onClick={() => setView("list")}
            aria-label="List view"
          >
            <List size={19} />
          </button>
        </div>
      </section>

      {showFilters && (
        <div className="compendium-sort-panel">
          <label htmlFor="entry-sort">Sort entries by</label>

          <select
            id="entry-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="name">Name</option>
            <option value="category">Category</option>
          </select>
        </div>
      )}

      <nav className="category-filter">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="compendium-results">
        <div>
          <strong>{filteredEntries.length}</strong> entries found
          {favoritesOnly && " · Favorites"}
        </div>

        <span>
          {view === "grid" ? "Grid View" : "List View"}
        </span>
      </div>

      {filteredEntries.length > 0 ? (
        <div className={`entry-collection ${view}`}>
          {filteredEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              view={view}
              onOpen={setSelectedEntry}
              onFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="compendium-empty">
          <Search size={34} />
          <h3>No entries found</h3>
          <p>Try another search or change your filters.</p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("All Entries");
              setFavoritesOnly(false);
            }}
          >
            Clear Filters
          </button>
        </div>
      )}

      <EntryPreview
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
        onFavorite={toggleFavorite}
        onViewDetails={openDetails}
      />

      {notification && (
        <div className="compendium-toast">
          {notification}
        </div>
      )}
    </div>
  );
}