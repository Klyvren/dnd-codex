
import { useState } from "react";
import { themePresets } from "../themes/themePresets";
import { Trash2, Palette, Sun, Moon } from "lucide-react";

export default function SettingsPage({
  theme,
  colorTheme,
  customThemes,
  activeTheme,
  setAppearance,
  setColorTheme,
  createCustomTheme,
  deleteCustomTheme,
}) {
  const [name, setName] = useState("");
  const [colors, setColors] = useState({
    bg: "#111318",
    surface: "#1A1D24",
    accent: "#C49A52",
    text: "#F1F3F5",
  });

  function handleColorChange(key, value) {
    setColors((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleCreateTheme(event) {
    event.preventDefault();

    if (!name.trim()) return;

    createCustomTheme(name.trim(), colors);

    setName("");
  }

  const allThemes = [...themePresets, ...customThemes];

  return (
    <div className="page-content settings-page">
      <h1>Settings</h1>
      <p className="settings-description">
        Customize your D&D Compendium appearance.
      </p>

      <section className="settings-section">
        <h2>Appearance</h2>

        <div className="appearance-options">
          <button
            className={`appearance-card ${
              theme === "dark" ? "selected" : ""
            }`}
            onClick={() => setAppearance("dark")}
          >
            <Moon size={22} />
            <span>Dark</span>
          </button>

          <button
            className={`appearance-card ${
              theme === "light" ? "selected" : ""
            }`}
            onClick={() => setAppearance("light")}
          >
            <Sun size={22} />
            <span>Light</span>
          </button>
        </div>
      </section>

      <section className="settings-section">
        <h2>Color Themes</h2>

        <div className="theme-grid">
          {allThemes.map((item) => {
            const preview = item.palettes[theme];

            return (
              <button
                key={item.id}
                className={`theme-card ${
                  colorTheme === item.id ? "selected" : ""
                }`}
                onClick={() => setColorTheme(item.id)}
                style={{
                  backgroundColor: preview.bg,
                  color: preview.text,
                  borderColor:
                    colorTheme === item.id
                      ? preview.accent
                      : preview.border,
                }}
              >
                <div className="theme-swatches">
                  <span style={{ background: preview.accent }} />
                  <span style={{ background: preview.surface }} />
                  <span style={{ background: preview.text }} />
                </div>

                <span>{item.name}</span>

                {item.id.startsWith("custom-") && (
                  <span className="custom-label">Custom</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="settings-section">
        <h2>
          <Palette size={19} />
          Create Custom Theme
        </h2>

        <form
          className="custom-theme-form"
          onSubmit={handleCreateTheme}
        >
          <label>
            Theme Name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="My Fantasy Theme"
              maxLength={30}
              required
            />
          </label>

          {[
            ["bg", "Background"],
            ["surface", "Surface"],
            ["accent", "Accent"],
            ["text", "Text"],
          ].map(([key, label]) => (
            <label className="color-field" key={key}>
              <span>{label}</span>
              <input
                type="color"
                value={colors[key]}
                onChange={(event) =>
                  handleColorChange(key, event.target.value)
                }
              />
            </label>
          ))}

          <button className="create-theme-button" type="submit">
            Create Theme
          </button>
        </form>
      </section>

      {customThemes.length > 0 && (
        <section className="settings-section">
          <h2>Manage Custom Themes</h2>

          {customThemes.map((item) => (
            <div className="custom-theme-row" key={item.id}>
              <span>{item.name}</span>

              <button
                className="delete-theme-button"
                onClick={() => deleteCustomTheme(item.id)}
                aria-label={`Delete ${item.name}`}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
