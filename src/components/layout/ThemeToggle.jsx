"use client";

import { MoonIcon, SunlightIcon } from "@/components/icons";
import { THEMES, THEME_STORAGE_KEY } from "@/constants/theme";

// The current theme lives on <html data-theme>, set before paint by the script in
// app/layout.js. This button flips it and saves the choice; its look is driven
// by the `light:` variant, so there is no React state to get out of sync.
export default function ThemeToggle({ className = "" }) {
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === THEMES.light ? THEMES.dark : THEMES.light;
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the switch still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      // --thumb / --inset size the knob; inside the header they follow the
      // --toggle-* variables (globals.css) from xl up so the toggle scales with the nav.
      className={`relative flex h-9 w-[76px] shrink-0 cursor-pointer items-center justify-between rounded-full border border-neutral-outline/70 bg-page/60 px-(--inset) transition [--inset:-1px] [--thumb:2.25rem] hover:border-neutral-outline xl:h-(--toggle-h,2.25rem) xl:w-(--toggle-w,76px) xl:[--inset:var(--toggle-inset,-1px)] xl:[--thumb:var(--toggle-thumb,2.25rem)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="toggle-sun absolute top-1/2 right-(--inset) size-(--thumb) -translate-y-1/2 rounded-full transition-[right] duration-200 light:right-[calc(100%_-_var(--thumb)_-_var(--inset))]"
      />
      <span className="relative grid size-(--thumb) place-items-center">
        <MoonIcon size={18} fill="currentColor" className="text-primary light:text-neon-stroke xl:size-[calc(var(--thumb)*0.52)]" />
      </span>
      <span className="relative grid size-(--thumb) place-items-center">
        <SunlightIcon size={20} className="text-neon-stroke light:text-muted xl:size-[calc(var(--thumb)*0.6)]" />
      </span>
    </button>
  );
}
