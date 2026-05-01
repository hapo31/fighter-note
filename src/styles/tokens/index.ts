import { colors } from "./colors";
import { semanticColors } from "./semantic-colors";
import { sizes } from "./sizes";

export const tokens = {
  colors,
  sizes,
} as const;

export const semanticTokens = {
  colors: semanticColors,
} as const;
