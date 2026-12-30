
export function applyTheme(appearance, palette) {
  const root = document.documentElement;

  root.setAttribute("data-theme", appearance);

  Object.entries(palette).forEach(([key, value]) => {
    const variable = `--${key.replace(
      /[A-Z]/g,
      (letter) => `-${letter.toLowerCase()}`
    )}`;

    root.style.setProperty(variable, value);
  });

  root.style.colorScheme = appearance;
}
