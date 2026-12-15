"use client";

import { useSyncExternalStore } from "react";

/**
 * Case studies are linkable: #project/<id> opens one.
 *
 * Opening and closing go through history.pushState / replaceState, which the
 * Next.js router patches and keeps in step with (Next 16 guide "Linking and
 * navigating", native History API). The browser's Back button closes a case
 * study opened on this page; a shared link closes to a clean URL.
 */
const PREFIX = "#project/";
const EVENT = "amine-projectlink";
/** Marks a history entry pushed by openProject (Back then closes the study). */
const MARK = "amineCaseStudy";

export function projectIdFromHash(hash: string): string | null {
  if (!hash.startsWith(PREFIX)) return null;
  try {
    const id = decodeURIComponent(hash.slice(PREFIX.length));
    return id || null;
  } catch {
    return null;
  }
}

function notify() {
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/** Id named in the URL (#project/<id>), or null. Unknown ids are the caller's to ignore. */
export function useLinkedProjectId(): string | null {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  return projectIdFromHash(hash);
}

function openedHere(): boolean {
  const state = window.history.state as Record<string, unknown> | null;
  return Boolean(state && state[MARK]);
}

function baseUrl() {
  return window.location.pathname + window.location.search;
}

export function openProject(id: string) {
  const current = projectIdFromHash(window.location.hash);
  if (current === id) return;
  const url = `${baseUrl()}${PREFIX}${encodeURIComponent(id)}`;
  if (current) {
    // Switching studies keeps a single history entry, so closing still closes.
    window.history.replaceState(openedHere() ? { [MARK]: true } : null, "", url);
  } else {
    window.history.pushState({ [MARK]: true }, "", url);
  }
  notify();
}

export function closeProject() {
  if (!projectIdFromHash(window.location.hash)) {
    notify();
    return;
  }
  if (openedHere()) {
    window.history.back();
    return;
  }
  // Arrived through a shared link: drop the hash and stay on the page.
  window.history.replaceState(null, "", baseUrl());
  notify();
}

export function projectUrl(id: string) {
  return `${window.location.origin}${baseUrl()}${PREFIX}${encodeURIComponent(id)}`;
}
