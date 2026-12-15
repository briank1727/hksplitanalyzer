"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import Dialog, { DialogActions } from "@/components/Dialog";
import { INPUT_BASE } from "@/components/inputStyles";
import OptionSelect, { TOGGLE_OPTIONS } from "@/components/OptionSelect";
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
 * Lets the player change any reelbug's note and switch reelbugs on or off
 * (disabled ones are hidden from the tracker). Edits are a draft until Save;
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

  const [disabled, setDisabled] = useState<ReadonlySet<string>>(
    () => new Set(prefs.disabled),
  );

  const setNote = (id: string, note: string) =>
    setNotes((prev) => new Map(prev).set(id, note.slice(0, NOTE_MAX_LENGTH)));

  const setEnabled = (id: string, enabled: boolean) =>
    setDisabled((prev) => {
      const next = new Set(prev);
      if (enabled) next.delete(id);
      else next.add(id);
      return next;
    });

  // Restoring defaults only resets the draft, like any other edit: Save keeps
  // it and Cancel undoes it, so it needs no confirmation of its own.
  const isAllDefault =
    disabled.size === 0 && REELBUGS.every((r) => notes.get(r.id) === r.note);

  const restoreDefaults = () => {
    setNotes(new Map(REELBUGS.map((r) => [r.id, r.note])));
    setDisabled(new Set());
  };

  const save = () => {
    // writePrefs drops notes that match their default.
    writePrefs({ notes, disabled });
    onDone();
  };

  return (
    <>
      <div className="mb-3 flex flex-wrap justify-center gap-x-6">
        <Button
          size="xs"
          variant="secondary"
          onClick={() => setDisabled(new Set())}
          disabled={disabled.size === 0}
        >
          Enable all
        </Button>
        <Button
          size="xs"
          variant="secondary"
          onClick={() => setDisabled(new Set(REELBUGS.map((r) => r.id)))}
          disabled={disabled.size === REELBUGS.length}
        >
          Disable all
        </Button>
        <Button
          size="xs"
          variant="secondary"
          onClick={restoreDefaults}
          disabled={isAllDefault}
        >
          Restore defaults
        </Button>
      </div>
      <ul className="-mr-2 max-h-[60vh] space-y-3 overflow-y-auto pr-2">
        {REELBUGS.map((r) => (
          <ReelbugRow
            key={r.id}
            reelbug={r}
            note={notes.get(r.id) ?? r.note}
            enabled={!disabled.has(r.id)}
            onNoteChange={(note) => setNote(r.id, note)}
            onEnabledChange={(enabled) => setEnabled(r.id, enabled)}
          />
        ))}
      </ul>
      <DialogActions>
        <Button size="md" variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button size="md" variant="success" active onClick={save}>
          Save
        </Button>
      </DialogActions>
    </>
  );
}

function ReelbugRow({
  reelbug,
  note,
  enabled,
  onNoteChange,
  onEnabledChange,
}: {
  reelbug: Reelbug;
  note: string;
  enabled: boolean;
  onNoteChange: (note: string) => void;
  onEnabledChange: (enabled: boolean) => void;
}) {
  const fieldId = `reelbug-note-${reelbug.id}`;
  const isDefault = note === reelbug.note;
  // Disabled reelbugs are faded, but their note can still be edited.
  const fade = enabled ? "" : "opacity-40";

  return (
    <li className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-b-0">
      <Image
        src={`/reelbugs/${reelbug.image}`}
        alt=""
        width={40}
        height={40}
        draggable={false}
        className={`h-10 w-10 shrink-0 object-contain transition-opacity ${fade}`}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <label
            htmlFor={fieldId}
            className={`text-base text-zinc-50 font-[family-name:var(--font-perpetua)] transition-opacity ${fade}`}
          >
            {reelbug.name}
          </label>
          <div className="flex items-center gap-2">
            {!isDefault && (
              <Button
                size="xs"
                variant="secondary"
                onClick={() => onNoteChange(reelbug.note)}
              >
                Default
              </Button>
            )}
            <OptionSelect
              label={reelbug.name}
              options={TOGGLE_OPTIONS}
              value={enabled ? "enabled" : "disabled"}
              onChange={(v) => onEnabledChange(v === "enabled")}
              className="text-sm"
            />
          </div>
        </div>
        <textarea
          id={fieldId}
          rows={2}
          value={note}
          maxLength={NOTE_MAX_LENGTH}
          placeholder="No note"
          onChange={(e) => onNoteChange(e.target.value)}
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
