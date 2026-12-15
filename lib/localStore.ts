import { useMemo, useSyncExternalStore } from "react";

/**
 * A single localStorage key that React components can subscribe to.
 *
 * Built for useSyncExternalStore: the server snapshot is null, so the server
 * render and the first client render agree, and changes made in other tabs
 * (the `storage` event) are picked up too.
 */
export type LocalStore = {
  readonly key: string;
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => string | null;
  getServerSnapshot: () => null;
  /** Saves `value` under the key, or removes the key when `value` is null. */
  write: (value: string | null) => void;
};

export function createLocalStore(key: string): LocalStore {
  const listeners = new Set<() => void>();

  return {
    key,
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => {
        if (e.key === key) listener();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
    getSnapshot: () => localStorage.getItem(key),
    getServerSnapshot: () => null,
    write(value) {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      listeners.forEach((l) => l());
    },
  };
}

/**
 * Reads `store` and parses its raw string with `parse`, re-parsing only when
 * the stored string changes. `parse` must be stable (e.g. a module-level
 * function) and must handle null, which is what the server render sees.
 */
export function useLocalStore<T>(
  store: LocalStore,
  parse: (raw: string | null) => T,
): T {
  const raw = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  return useMemo(() => parse(raw), [raw, parse]);
}
