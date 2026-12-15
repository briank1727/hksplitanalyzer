/**
 * Player customizations for the reelbug tracker, saved in localStorage:
 * notes that replace the defaults in reelbugs.ts, and reelbugs the player
 * has switched off.
 *
 * Only real changes are saved: a note equal to its default is dropped, and
 * the key is removed when nothing is customized. An empty-string note is a
 * deliberate override (the player cleared the note), not "use the default".
 */

import { createLocalStore } from "@/lib/localStore";
import { REELBUGS_BY_ID, type Reelbug } from "@/lib/reelbugs";

/** Longest note a player can save. */
export const NOTE_MAX_LENGTH = 120;

export type ReelbugPrefs = {
  /** Note overrides, keyed by reelbug id. */
  readonly notes: ReadonlyMap<string, string>;
  /** Ids of reelbugs the player has disabled. */
  readonly disabled: ReadonlySet<string>;
};

export const DEFAULT_PREFS: ReelbugPrefs = {
  notes: new Map(),
  disabled: new Set(),
};

export const prefsStore = createLocalStore("hksplitanalyzer:reelbugs:prefs:v1");

/** The stored JSON shape. */
type StoredPrefs = {
  notes?: Record<string, string>;
  disabled?: string[];
};

/**
 * Keeps only changes that still make sense: drops ids missing from the data
 * file, cuts notes to NOTE_MAX_LENGTH and drops notes equal to the default.
 */
function normalize(
  notes: Iterable<[string, unknown]>,
  disabled: Iterable<unknown>,
): ReelbugPrefs {
  const cleanNotes = new Map<string, string>();
  for (const [id, note] of notes) {
    const reelbug = REELBUGS_BY_ID.get(id);
    if (!reelbug || typeof note !== "string") continue;
    const clipped = note.slice(0, NOTE_MAX_LENGTH);
    if (clipped !== reelbug.note) cleanNotes.set(id, clipped);
  }

  const cleanDisabled = new Set<string>();
  for (const id of disabled) {
    if (typeof id === "string" && REELBUGS_BY_ID.has(id)) {
      cleanDisabled.add(id);
    }
  }

  return { notes: cleanNotes, disabled: cleanDisabled };
}

function isEmpty(prefs: ReelbugPrefs) {
  return prefs.notes.size === 0 && prefs.disabled.size === 0;
}

/** Parses the stored string; anything malformed falls back to no changes. */
export function parsePrefs(raw: string | null): ReelbugPrefs {
  if (!raw) return DEFAULT_PREFS;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return DEFAULT_PREFS;
    const { notes, disabled } = parsed as Record<string, unknown>;
    const prefs = normalize(
      typeof notes === "object" && notes !== null ? Object.entries(notes) : [],
      Array.isArray(disabled) ? disabled : [],
    );
    return isEmpty(prefs) ? DEFAULT_PREFS : prefs;
  } catch {
    return DEFAULT_PREFS;
  }
}

/** Saves `prefs`, removing the key when nothing is customized. */
export function writePrefs(prefs: ReelbugPrefs) {
  const clean = normalize(prefs.notes, prefs.disabled);
  if (isEmpty(clean)) {
    prefsStore.write(null);
    return;
  }
  const stored: StoredPrefs = {};
  if (clean.notes.size > 0) stored.notes = Object.fromEntries(clean.notes);
  if (clean.disabled.size > 0) stored.disabled = [...clean.disabled];
  prefsStore.write(JSON.stringify(stored));
}

/** The note to show for `reelbug`: the player's override, else the default. */
export function noteFor(reelbug: Reelbug, prefs: ReelbugPrefs): string {
  return prefs.notes.get(reelbug.id) ?? reelbug.note;
}

/** Whether the player has left `reelbug` enabled. */
export function isEnabled(reelbug: Reelbug, prefs: ReelbugPrefs): boolean {
  return !prefs.disabled.has(reelbug.id);
}
