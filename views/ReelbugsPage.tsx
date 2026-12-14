"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Dialog from "@/components/Dialog";
import { AREAS, REELBUGS, type Area } from "@/lib/reelbugs";

const STORAGE_KEY = "hksplitanalyzer:reelbugs:v1";

type CaughtFilter = "all" | "caught" | "uncaught";

// --- localStorage-backed store -------------------------------------------
// useSyncExternalStore keeps server and first client render in agreement
// (server snapshot is null) and also picks up changes made in other tabs.

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return null;
}

function writeCaught(ids: Set<string>) {
  if (ids.size === 0) localStorage.removeItem(STORAGE_KEY);
  else localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  listeners.forEach((l) => l());
}

const VALID_IDS = new Set(REELBUGS.map((r) => r.id));

function parseCaught(raw: string | null): Set<string> {
  if (!raw) return new Set();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    // Ignore ids that no longer exist in the data file.
    return new Set(
      parsed.filter((id): id is string => typeof id === "string" && VALID_IDS.has(id)),
    );
  } catch {
    return new Set();
  }
}

// --- page ------------------------------------------------------------------

const chipClass = (active: boolean) =>
  `px-3 py-1 rounded-full border text-sm transition-colors ${
    active
      ? "border-black bg-black text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-black"
      : "border-black/15 text-zinc-600 hover:border-black/40 hover:text-black dark:border-white/20 dark:text-zinc-400 dark:hover:border-white/50 dark:hover:text-zinc-50"
  }`;

export default function ReelbugsPage() {
  const router = useRouter();
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const caught = useMemo(() => parseCaught(raw), [raw]);

  const [area, setArea] = useState<Area | null>(null);
  const [caughtFilter, setCaughtFilter] = useState<CaughtFilter>("all");
  const [confirmReset, setConfirmReset] = useState(false);

  const inArea = useMemo(
    () => (area ? REELBUGS.filter((r) => r.areas.includes(area)) : REELBUGS),
    [area],
  );

  const visible = inArea.filter((r) =>
    caughtFilter === "all"
      ? true
      : caughtFilter === "caught"
        ? caught.has(r.id)
        : !caught.has(r.id),
  );

  const caughtInArea = inArea.filter((r) => caught.has(r.id)).length;

  const toggle = (id: string) => {
    const next = new Set(caught);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeCaught(next);
  };

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
      <header className="relative flex items-center justify-center px-4 py-4 border-b border-black/10 dark:border-white/15">
        <div className="absolute left-4">
          <Button size="sm" onClick={() => router.push("/")}>
            Back
          </Button>
        </div>
        <h1
          className="text-3xl text-black dark:text-zinc-50"
          style={{ fontFamily: "var(--font-trajan)" }}
        >
          Reelbugs
        </h1>
      </header>

      <main className="flex flex-col flex-1 min-h-0 overflow-y-auto">
        <div className="flex flex-col gap-4 p-4 max-w-6xl w-full mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p
              className="text-xl text-black dark:text-zinc-50"
              style={{ fontFamily: "var(--font-perpetua)" }}
            >
              {caught.size} / {REELBUGS.length} caught
              {area && (
                <span className="text-zinc-500 dark:text-zinc-400">
                  {" "}
                  · {caughtInArea} / {inArea.length} in {area}
                </span>
              )}
            </p>
            <Button
              size="sm"
              onClick={() => setConfirmReset(true)}
              disabled={caught.size === 0}
            >
              Reset
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" className={chipClass(area === null)} onClick={() => setArea(null)}>
              All areas
            </button>
            {AREAS.map((a) => (
              <button
                key={a}
                type="button"
                className={chipClass(area === a)}
                onClick={() => setArea(a)}
              >
                {a}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "All"],
                ["caught", "Caught"],
                ["uncaught", "Not caught"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={chipClass(caughtFilter === value)}
                onClick={() => setCaughtFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="py-8 text-center text-zinc-500 dark:text-zinc-400">
              No reelbugs match this filter.
            </p>
          ) : (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-3">
              {visible.map((r) => {
                const isCaught = caught.has(r.id);
                return (
                  <li key={r.id}>
                    <button
                      type="button"
                      aria-pressed={isCaught}
                      onClick={() => toggle(r.id)}
                      className={`flex h-full w-full flex-col items-center gap-2 rounded-xl border-2 bg-white p-3 transition-colors dark:bg-zinc-900 ${
                        isCaught
                          ? "border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.6)]"
                          : "border-black/10 hover:border-black/30 dark:border-white/10 dark:hover:border-white/30"
                      }`}
                    >
                      <Image
                        src={`/reelbugs/${r.image}`}
                        alt={r.name}
                        width={96}
                        height={96}
                        className="h-24 w-24 object-contain"
                      />
                      <span
                        className="text-center text-lg leading-tight text-black dark:text-zinc-50"
                        style={{ fontFamily: "var(--font-perpetua)" }}
                      >
                        {r.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>

      <Dialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset all reelbugs?"
      >
        <p>This will un-check every reelbug you have marked as caught. This cannot be undone.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button size="sm" onClick={() => setConfirmReset(false)}>
            Cancel
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              writeCaught(new Set());
              setConfirmReset(false);
            }}
          >
            Reset
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
