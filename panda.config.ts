import { defineConfig } from "@pandacss/dev";
import { conditions } from "./src/styles/conditions";
import { semanticTokens, tokens } from "./src/styles/tokens";

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // Where to look for your css declarations
  include: ["./src/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],

  // Files to exclude
  exclude: [],

  conditions,

  // Useful for theme customization
  theme: {
    extend: {
      tokens,
      semanticTokens,
    },
  },

  globalCss: {
    "html, body": {
      minHeight: "100%",
    },
    body: {
      background: "background",
      color: "text",
    },
    "html[data-color-mode='dark']": {
      colorScheme: "dark",
    },
    "html[data-color-mode='light']": {
      colorScheme: "light",
    },
  },

  // The output directory for your css system
  outdir: "styled-system",
});
