
import { useEffect, useState } from "react";
import { themePresets } from "../themes/themePresets";
import { applyTheme } from "../themes/themeUtils";

const STORAGE_KEY = "dnd-theme-settings";

const defaultSettings = {
  appearance: "dark",
  colorTheme: "obsidianGold",
  customThemes: [],
};

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return defaultSettings;

    const parsed = JSON.parse(saved);

    return {
      ...defaultSettings,
      ...parsed,
      customThemes: Array.isArray(parsed.customThemes)
        ? parsed.customThemes
        : [],
    };
  } catch {
    return defaultSettings;
  }
}

export function useTheme() {
  const [settings, setSettings] = useState(loadSettings);

  const activeTheme =
    settings.customThemes.find(
      (theme) => theme.id === settings.colorTheme
    ) ||
    themePresets.find(
      (theme) => theme.id === settings.colorTheme
    ) ||
    themePresets[0];

  const palette =
    activeTheme.palettes[settings.appearance];

  useEffect(() => {
    applyTheme(settings.appearance, palette);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(settings)
    );
  }, [settings, palette]);

  function setAppearance(appearance) {
    setSettings((current) => ({
      ...current,
      appearance,
    }));
  }

  function setColorTheme(colorTheme) {
    setSettings((current) => ({
      ...current,
      colorTheme,
    }));
  }

  function toggleTheme() {
    setSettings((current) => ({
      ...current,
      appearance:
        current.appearance === "dark" ? "light" : "dark",
    }));
  }

  function createCustomTheme(name, colors) {
    const newTheme = {
      id: `custom-${crypto.randomUUID()}`,
      name,
      palettes: {
        dark: {
          ...themePresets[0].palettes.dark,
          ...colors,
        },
        light: {
          ...themePresets[0].palettes.light,
          ...colors,
        },
      },
    };

    setSettings((current) => ({
      ...current,
      customThemes: [...current.customThemes, newTheme],
      colorTheme: newTheme.id,
    }));
  }

  function deleteCustomTheme(id) {
    setSettings((current) => ({
      ...current,
      customThemes: current.customThemes.filter(
        (theme) => theme.id !== id
      ),
      colorTheme:
        current.colorTheme === id
          ? "obsidianGold"
          : current.colorTheme,
    }));
  }

  return {
    theme: settings.appearance,
    colorTheme: settings.colorTheme,
    customThemes: settings.customThemes,
    activeTheme,
    palette,
    setAppearance,
    setColorTheme,
    toggleTheme,
    createCustomTheme,
    deleteCustomTheme,
  };
}
