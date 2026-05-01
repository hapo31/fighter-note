export const conditions = {
  dark: '[data-color-mode="dark"] &',
  light: '[data-color-mode="light"] &',
  mobile: "@media (max-width: 767px) and (orientation: portrait)",
} as const;
