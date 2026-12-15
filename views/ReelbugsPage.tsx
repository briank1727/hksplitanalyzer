"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import Dialog from "@/components/Dialog";
import Panel from "@/components/Panel";
import SiteHeader from "@/components/SiteHeader";
import { AREAS, LURE_IMAGES, REELBUGS, type Area } from "@/lib/reelbugs";

const STORAGE_KEY = "hksplitanalyzer:reelbugs:v1";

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
      parsed.filter(
        (id): id is string => typeof id === "string" && VALID_IDS.has(id),
      ),
    );
  } catch {
    return new Set();
  }
}

// --- page ------------------------------------------------------------------

type AreaChoice = Area | "all";

const AREA_CHOICES: readonly { value: AreaChoice; label: string }[] = [
  { value: "all", label: "All Areas" },
  ...AREAS.map((a) => ({ value: a, label: a })),
];

export default function ReelbugsPage() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const caught = useMemo(() => parseCaught(raw), [raw]);

  const [area, setArea] = useState<AreaChoice>("all");
  const [confirmReset, setConfirmReset] = useState(false);

  const inArea = useMemo(
    () =>
      area === "all"
        ? REELBUGS
        : REELBUGS.filter((r) => r.areas.includes(area)),
    [area],
  );

  const caughtInArea = inArea.filter((r) => caught.has(r.id)).length;

  const toggle = (id: string) => {
    const next = new Set(caught);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeCaught(next);
  };

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-transparent">
      <SiteHeader />
      <h1 className="pb-2 text-center text-4xl text-black font-[family-name:var(--font-trajan)] dark:text-zinc-50 dark:[text-shadow:0_0_8px_rgba(255,255,255,0.4)]">
        Reelbugs
      </h1>

      <main className="flex flex-col flex-1">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 pb-8">
          <Panel
            showEmbellishments
            className="flex flex-col items-center gap-3"
          >
            <p className="text-2xl text-black font-[family-name:var(--font-perpetua)] dark:text-zinc-50">
              {caught.size} / {REELBUGS.length} caught
            </p>
            <div
              role="group"
              aria-label="Area"
              className="grid w-full max-w-3xl grid-cols-2 gap-x-2 gap-y-1 sm:grid-cols-3"
            >
              {AREA_CHOICES.map(({ value, label }) => (
                <Button
                  key={value}
                  size="xs"
                  variant={area === value ? "primary" : "secondary"}
                  active={area === value}
                  aria-pressed={area === value}
                  onClick={() => setArea(value)}
                >
                  {label}
                </Button>
              ))}
            </div>
            {area !== "all" && (
              <p className="text-zinc-500 font-[family-name:var(--font-perpetua)] text-lg dark:text-zinc-400">
                {caughtInArea} / {inArea.length} caught in {area}
              </p>
            )}
            <Button
              size="sm"
              onClick={() => setConfirmReset(true)}
              disabled={caught.size === 0}
            >
              Reset
            </Button>
          </Panel>

          <Panel>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] auto-rows-fr gap-3">
              {inArea.map((r) => {
                const isCaught = caught.has(r.id);
                return (
                  <li key={r.id}>
                    <button
                      type="button"
                      aria-pressed={isCaught}
                      onClick={() => toggle(r.id)}
                      className={`relative flex h-full w-full select-none flex-col items-center gap-2 rounded-xl border-2 p-3 transition-[border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                        isCaught
                          ? "border-amber-400 bg-amber-400/10 shadow-[0_0_10px_rgba(251,191,36,0.6)]"
                          : "border-black/10 bg-white hover:border-black/30 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/30"
                      }`}
                    >
                      <Image
                        src={`/lures/${LURE_IMAGES[r.lure]}`}
                        alt={r.lure}
                        title={r.lure}
                        width={24}
                        height={24}
                        draggable={false}
                        className="pointer-events-none absolute right-2 top-2 h-6 w-6 object-contain"
                      />
                      <Image
                        src={`/reelbugs/${r.image}`}
                        alt={r.name}
                        width={96}
                        height={96}
                        draggable={false}
                        className="pointer-events-none h-24 w-24 object-contain"
                      />
                      <span className="text-center text-lg leading-tight text-black font-[family-name:var(--font-perpetua)] dark:text-zinc-50">
                        {r.name}
                      </span>
                      {r.note && (
                        <span className="text-center text-sm leading-snug text-zinc-600 font-[family-name:var(--font-perpetua)] dark:text-zinc-400">
                          {r.note}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </main>

      <Dialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset all reelbugs?"
        size="sm"
        centerTitle
      >
        <p className="text-center text-base">
          This will un-check{" "}
          {caught.size === 1 ? "the 1 reelbug" : `all ${caught.size} reelbugs`}{" "}
          you have marked as caught. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-center gap-6">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setConfirmReset(false)}
          >
            Cancel
          </Button>
          <Button
            size="sm"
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
