import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// False on the server and during hydration, true after. Chance only happens in
// the browser, so anything random waits for this.
export function useInBrowser(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

// Which pieces this visitor has opened. It never leaves their browser.
const KEY = "pieces-read";

export function getRead(): string[] {
  try {
    const read = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(read) ? read : [];
  } catch {
    return [];
  }
}

export function markRead(slug: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...new Set([...getRead(), slug])]));
  } catch {
    // Storage can be blocked. Dealing still works, it just forgets.
  }
}
