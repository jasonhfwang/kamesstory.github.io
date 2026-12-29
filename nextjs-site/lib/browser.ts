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
