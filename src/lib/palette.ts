const PALETTE_EVENT = "amine-palette-open";

/** Open the search palette (it also opens with Ctrl K or ⌘K). */
export function openPalette() {
  window.dispatchEvent(new Event(PALETTE_EVENT));
}

export function onPaletteRequest(handler: () => void) {
  window.addEventListener(PALETTE_EVENT, handler);
  return () => window.removeEventListener(PALETTE_EVENT, handler);
}

/**
 * Scroll to a section or anchor and move keyboard focus into it, so the next
 * Tab continues from there instead of from the top of the page.
 */
export function goToSection(id: string, smooth: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  if (el.hasAttribute("tabindex")) el.focus({ preventScroll: true });
}
