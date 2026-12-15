"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import Dialog, { DialogActions } from "@/components/Dialog";
import Panel from "@/components/Panel";
import ReelbugCustomizeDialog from "@/components/ReelbugCustomizeDialog";
import SiteHeader from "@/components/SiteHeader";
import { createLocalStore, useLocalStore } from "@/lib/localStore";
import {
  isEnabled,
  noteFor,
  parsePrefs,
  prefsStore,
} from "@/lib/reelbugPrefs";
import {
  AREAS,
  LURE_IMAGES,
  REELBUGS,
  REELBUGS_BY_ID,
  type Area,
} from "@/lib/reelbugs";

// --- caught reelbugs (localStorage) ----------------------------------------

const caughtStore = createLocalStore("hksplitanalyzer:reelbugs:v1");

function writeCaught(ids: Set<string>) {
  caughtStore.write(ids.size === 0 ? null : JSON.stringify([...ids]));
}

function parseCaught(raw: string | null): Set<string> {
  if (!raw) return new Set();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    // Ignore ids that no longer exist in the data file.
    return new Set(
      parsed.filter(
        (id): id is string => typeof id === "string" && REELBUGS_BY_ID.has(id),
      ),
    );
  } catch {
    return new Set();
  }
}

// --- page ------------------------------------------------------------------

type AreaChoice = Area | "all";

export default function ReelbugsPage() {
  const caught = useLocalStore(caughtStore, parseCaught);
  const prefs = useLocalStore(prefsStore, parsePrefs);

  const [chosenArea, setArea] = useState<AreaChoice>("all");
  const [confirmReset, setConfirmReset] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  // Disabled reelbugs are hidden and left out of every count. Their caught
  // state is kept, so re-enabling one brings its progress back.
  const enabled = useMemo(
    () => REELBUGS.filter((r) => isEnabled(r, prefs)),
    [prefs],
  );

  // Only areas with at least one enabled reelbug, in enum order.
  const areaChoices = useMemo(() => {
    const used = new Set(enabled.flatMap((r) => r.areas));
    return [
      { value: "all" as AreaChoice, label: "All Areas" },
      ...AREAS.filter((a) => used.has(a)).map((a) => ({ value: a, label: a })),
    ];
  }, [enabled]);

  // If the chosen area loses all its enabled reelbugs, show every area.
  const area: AreaChoice = areaChoices.some((c) => c.value === chosenArea)
    ? chosenArea
    : "all";

  const inArea = useMemo(
    () =>
      area === "all"
        ? enabled
        : enabled.filter((r) => r.areas.includes(area)),
    [area, enabled],
  );

  const caughtCount = enabled.filter((r) => caught.has(r.id)).length;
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
              {caughtCount} / {enabled.length} caught
            </p>
            <div
              role="group"
              aria-label="Area"
              className="grid w-full max-w-3xl grid-cols-2 gap-x-2 gap-y-1 sm:grid-cols-3"
            >
              {areaChoices.map(({ value, label }) => (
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
            {/* Always shown (even for All Areas) so the panel keeps its height
                when switching filters. */}
            <p className="text-zinc-500 font-[family-name:var(--font-perpetua)] text-lg dark:text-zinc-400">
              {caughtInArea} / {inArea.length} caught in{" "}
              {area === "all" ? "All Areas" : area}
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Button size="sm" onClick={() => setCustomizeOpen(true)}>
                Customize
              </Button>
              <Button
                size="sm"
                onClick={() => setConfirmReset(true)}
                disabled={caughtCount === 0}
              >
                Reset
              </Button>
            </div>
          </Panel>

          <Panel>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] auto-rows-[14rem] gap-3">
              {inArea.map((r) => {
                const isCaught = caught.has(r.id);
                const note = noteFor(r, prefs);
                return (
                  <li key={r.id}>
                    <button
                      type="button"
                      aria-pressed={isCaught}
                      onClick={() => toggle(r.id)}
                      className={`relative flex h-full w-full select-none flex-col overflow-hidden items-center gap-2 rounded-xl border-2 p-3 transition-[border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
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
                        className="pointer-events-none h-24 w-24 shrink-0 object-contain"
                      />
                      <span className="line-clamp-2 text-center text-lg leading-tight text-black font-[family-name:var(--font-perpetua)] dark:text-zinc-50">
                        {r.name}
                      </span>
                      {note && (
                        <span
                          title={note}
                          className="line-clamp-3 text-center text-sm leading-snug text-zinc-600 font-[family-name:var(--font-perpetua)] dark:text-zinc-400"
                        >
                          {note}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            {inArea.length === 0 && (
              <p className="py-6 text-center text-lg text-zinc-500 font-[family-name:var(--font-perpetua)] dark:text-zinc-400">
                Every reelbug is disabled. Use Customize to enable some.
              </p>
            )}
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
          {caughtCount === 1 ? "the 1 reelbug" : `all ${caughtCount} reelbugs`}{" "}
          you have marked as caught. Disabled reelbugs keep their progress.
          This cannot be undone.
        </p>
        <DialogActions>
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
              // Only enabled reelbugs are reset; disabled ones keep progress.
              writeCaught(
                new Set([...caught].filter((id) => prefs.disabled.has(id))),
              );
              setConfirmReset(false);
            }}
          >
            Reset
          </Button>
        </DialogActions>
      </Dialog>

      <ReelbugCustomizeDialog
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        prefs={prefs}
      />
    </div>
  );
}
