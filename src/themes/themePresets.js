
const palettes = {
  obsidianGold: {
    dark: {
      bg: "#111318",
      surface: "#1A1D24",
      surfaceHover: "#252A34",
      border: "#303541",
      text: "#F1F3F5",
      muted: "#9299A6",
      accent: "#C49A52",
    },
    light: {
      bg: "#F4F2ED",
      surface: "#FFFFFF",
      surfaceHover: "#EEEAE2",
      border: "#DED8CC",
      text: "#292720",
      muted: "#777267",
      accent: "#9B712D",
    },
  },

  parchment: {
    dark: {
      bg: "#211C17",
      surface: "#30271F",
      surfaceHover: "#403529",
      border: "#514333",
      text: "#F0E4D0",
      muted: "#B5A48C",
      accent: "#D0A76D",
    },
    light: {
      bg: "#F1E6D1",
      surface: "#FAF2E4",
      surfaceHover: "#E9DCC4",
      border: "#D5C4A6",
      text: "#403322",
      muted: "#86745A",
      accent: "#A77B42",
    },
  },

  emerald: {
    dark: {
      bg: "#101B18",
      surface: "#172923",
      surfaceHover: "#20382F",
      border: "#315044",
      text: "#E5F1E9",
      muted: "#9CB5A5",
      accent: "#53B68B",
    },
    light: {
      bg: "#EAF3EC",
      surface: "#FFFFFF",
      surfaceHover: "#DCEBE0",
      border: "#C5D9CA",
      text: "#20392C",
      muted: "#718B78",
      accent: "#25845C",
    },
  },

  arcane: {
    dark: {
      bg: "#111827",
      surface: "#19243A",
      surfaceHover: "#24334E",
      border: "#354665",
      text: "#E8EEFA",
      muted: "#9EADC8",
      accent: "#83A9F2",
    },
    light: {
      bg: "#EDF2FA",
      surface: "#FFFFFF",
      surfaceHover: "#E1EAF7",
      border: "#CFDAEB",
      text: "#253653",
      muted: "#7183A1",
      accent: "#527BC4",
    },
  },

  mystic: {
    dark: {
      bg: "#1A1622",
      surface: "#282033",
      surfaceHover: "#382B46",
      border: "#4A3A5C",
      text: "#F0EAF7",
      muted: "#B5A5C8",
      accent: "#B99ADD",
    },
    light: {
      bg: "#F1ECF7",
      surface: "#FFFFFF",
      surfaceHover: "#E8DFF1",
      border: "#D9CBE7",
      text: "#392C49",
      muted: "#877497",
      accent: "#9270B8",
    },
  },
};

export const themePresets = [
  {
    id: "obsidianGold",
    name: "Obsidian Gold",
    palettes: palettes.obsidianGold,
  },
  {
    id: "parchment",
    name: "Parchment",
    palettes: palettes.parchment,
  },
  {
    id: "emerald",
    name: "Emerald",
    palettes: palettes.emerald,
  },
  {
    id: "arcane",
    name: "Arcane",
    palettes: palettes.arcane,
  },
  {
    id: "mystic",
    name: "Mystic",
    palettes: palettes.mystic,
  },
];
