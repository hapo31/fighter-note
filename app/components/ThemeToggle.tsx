import { useSyncExternalStore } from "react";
import { css } from "../../styled-system/css";

type ColorMode = "light" | "dark";

const colorModeListeners = new Set<() => void>();

function isColorMode(value: string | undefined): value is ColorMode {
  return value === "light" || value === "dark";
}

function getPreferredColorMode(): ColorMode {
  if (typeof document !== "undefined") {
    const currentMode = document.documentElement.dataset.colorMode as
      | ColorMode
      | undefined;

    if (isColorMode(currentMode)) {
      return currentMode;
    }
  }

  return "light";
}

function setDocumentColorMode(colorMode: ColorMode) {
  document.documentElement.dataset.colorMode = colorMode;
}

function subscribeToColorMode(listener: () => void) {
  colorModeListeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    colorModeListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function updateColorMode(colorMode: ColorMode) {
  setDocumentColorMode(colorMode);

  for (const listener of colorModeListeners) {
    listener();
  }
}

function getServerColorModeSnapshot(): ColorMode {
  return "light";
}

export function ThemeToggle() {
  const colorMode = useSyncExternalStore(
    subscribeToColorMode,
    getPreferredColorMode,
    getServerColorModeSnapshot,
  );
  const nextMode = colorMode === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      aria-label={`${nextMode} theme に切り替え`}
      aria-pressed={colorMode === "dark"}
      onClick={() => {
        updateColorMode(nextMode);
      }}
      className={css({
        alignItems: "center",
        bg: "surface",
        borderColor: "border",
        borderRadius: "md",
        borderWidth: "1",
        color: "text",
        cursor: "pointer",
        display: "inline-flex",
        fontSize: "sm",
        fontWeight: "medium",
        gap: "2",
        h: "10",
        px: "3",
        transition: "colors",
        _hover: {
          bg: "surfaceHover",
        },
        _focusVisible: {
          outlineStyle: "solid",
          outlineWidth: "2",
          outlineColor: "primary",
          outlineOffset: "2",
        },
      })}
    >
      {colorMode === "light" ? "Light" : "Dark"}
    </button>
  );
}
