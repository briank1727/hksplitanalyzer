"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import Dialog, { DialogActions } from "@/components/Dialog";
import { INPUT_BASE } from "@/components/inputStyles";
import {
  NOTE_MAX_LENGTH,
  noteFor,
  writePrefs,
  type ReelbugPrefs,
} from "@/lib/reelbugPrefs";
import { REELBUGS, type Reelbug } from "@/lib/reelbugs";

type ReelbugCustomizeDialogProps = {
  open: boolean;
  onClose: () => void;
  prefs: ReelbugPrefs;
};

/**
 * Lets the player change any reelbug's note. Edits are a draft until Save;
 * Cancel or closing the dialog throws them away.
 */
export default function ReelbugCustomizeDialog({
  open,
  onClose,
  prefs,
}: ReelbugCustomizeDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title="Customize Reelbugs">
      {/* Dialog renders nothing while closed, so the form (and its draft)
          is created fresh from the saved prefs every time it opens. */}
      <CustomizeForm prefs={prefs} onDone={onClose} />
    </Dialog>
  );
}

function CustomizeForm({
  prefs,
  onDone,
}: {
  prefs: ReelbugPrefs;
  onDone: () => void;
}) {
  const [notes, setNotes] = useState<ReadonlyMap<string, string>>(
    () => new Map(REELBUGS.map((r) => [r.id, noteFor(r, prefs)])),
  );

  const setNote = (id: string, note: string) =>
    setNotes((prev) => new Map(prev).set(id, note.slice(0, NOTE_MAX_LENGTH)));

  const save = () => {
    // writePrefs drops notes that match their default.
    writePrefs({ ...prefs, notes });
    onDone();
  };

  return (
    <>
      <ul className="-mr-2 max-h-[60vh] space-y-3 overflow-y-auto pr-2">
        {REELBUGS.map((r) => (
          <NoteRow
            key={r.id}
            reelbug={r}
            note={notes.get(r.id) ?? r.note}
            onChange={(note) => setNote(r.id, note)}
          />
        ))}
      </ul>
      <DialogActions>
        <Button size="sm" variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button size="sm" onClick={save}>
          Save
        </Button>
      </DialogActions>
    </>
  );
}

function NoteRow({
  reelbug,
  note,
  onChange,
}: {
  reelbug: Reelbug;
  note: string;
  onChange: (note: string) => void;
}) {
  const fieldId = `reelbug-note-${reelbug.id}`;
  const isDefault = note === reelbug.note;

  return (
    <li className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-b-0">
      <Image
        src={`/reelbugs/${reelbug.image}`}
        alt=""
        width={40}
        height={40}
        draggable={false}
        className="h-10 w-10 shrink-0 object-contain"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={fieldId}
            className="text-base text-zinc-50 font-[family-name:var(--font-perpetua)]"
          >
            {reelbug.name}
          </label>
          {!isDefault && (
            <Button
              size="xs"
              variant="secondary"
              onClick={() => onChange(reelbug.note)}
            >
              Default
            </Button>
          )}
        </div>
        <textarea
          id={fieldId}
          rows={2}
          value={note}
          maxLength={NOTE_MAX_LENGTH}
          placeholder="No note"
          onChange={(e) => onChange(e.target.value)}
          className={`${INPUT_BASE} resize-none py-1 text-zinc-200 placeholder:text-zinc-600`}
        />
        <span
          className={`self-end text-xs tabular-nums ${
            note.length >= NOTE_MAX_LENGTH ? "text-amber-400" : "text-zinc-500"
          }`}
        >
          {note.length}/{NOTE_MAX_LENGTH}
        </span>
      </div>
    </li>
  );
}
