export const semanticColors = {
  background: {
    value: {
      base: "{colors.gray.50}",
      _dark: "{colors.gray.950}",
    },
  },
  backgroundAccent: {
    value: {
      base: "{colors.gray.100}",
      _dark: "{colors.gray.900}",
    },
  },
  border: {
    value: {
      base: "{colors.gray.200}",
      _dark: "{colors.gray.700}",
    },
  },
  muted: {
    value: {
      base: "{colors.gray.500}",
      _dark: "{colors.gray.200}",
    },
  },
  primary: {
    value: {
      base: "{colors.blue.600}",
      _dark: "{colors.blue.500}",
    },
  },
  primaryContrast: {
    value: {
      base: "{colors.white}",
      _dark: "{colors.gray.950}",
    },
  },
  surface: {
    value: {
      base: "{colors.white}",
      _dark: "{colors.gray.900}",
    },
  },
  surfaceHover: {
    value: {
      base: "{colors.blue.50}",
      _dark: "{colors.gray.800}",
    },
  },
  text: {
    value: {
      base: "{colors.gray.900}",
      _dark: "{colors.gray.50}",
    },
  },
} as const;
