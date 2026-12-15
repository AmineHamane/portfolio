/**
 * While a dialog is open, the page behind it is inert (no focus, hidden from
 * screen readers) and does not scroll. Counted, so a dialog opened over
 * another one (search over a case study) releases the page only once both close.
 */
let openCount = 0;
let previousOverflow = "";

export function lockPage(): () => void {
  const shell = document.getElementById("site");
  if (openCount === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    shell?.setAttribute("inert", "");
  }
  openCount += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    openCount -= 1;
    if (openCount === 0) {
      document.body.style.overflow = previousOverflow;
      shell?.removeAttribute("inert");
    }
  };
}

/**
 * Put focus back where it was, if that element is still on the page.
 * Otherwise (opened from a shared link, or the opener is gone) focus the
 * fallback and let the browser bring it into view.
 */
export function restoreFocus(el: Element | null, fallback?: () => HTMLElement | null) {
  if (el instanceof HTMLElement && el !== document.body && el.isConnected && !el.closest("[inert]")) {
    el.focus({ preventScroll: true });
    return;
  }
  fallback?.()?.focus();
}
