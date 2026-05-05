import { useSyncExternalStore } from "react";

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
      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-border bg-card px-3 font-medium text-foreground text-sm transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
    >
      {colorMode === "light" ? "Light" : "Dark"}
    </button>
  );
}
