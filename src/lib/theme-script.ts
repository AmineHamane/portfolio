/** Where the visitor's theme choice is kept. */
export const THEME_STORAGE_KEY = "amine-portfolio-theme";

/**
 * Runs in <head> before the first paint so a saved light theme never flashes
 * dark first (Next.js guide: "How to prevent flash before hydration").
 */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
