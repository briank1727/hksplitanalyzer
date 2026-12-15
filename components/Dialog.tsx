"use client";

import { useEffect, type ReactNode } from "react";
import CloseIcon from "@mui/icons-material/Close";
import Panel, { NESTED_PANEL_COLOR } from "@/components/Panel";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  // "sm" suits short confirmations; "md" (the default) fits lists and forms.
  size?: "sm" | "md";
  // Center the title over the dialog instead of aligning it left.
  centerTitle?: boolean;
};

const SIZE_CLASS = { sm: "max-w-md", md: "max-w-2xl" } as const;

export default function Dialog({
  open,
  onClose,
  title,
  children,
  size = "md",
  centerTitle = false,
}: DialogProps) {
  // Lock background scrolling while the dialog is open. The page's scroll
  // container is <main> (html/body are pinned to the viewport height), so we
  // lock that and the body for good measure, restoring both on close.
  useEffect(() => {
    if (!open) return;

    const main = document.querySelector("main");
    const previous = {
      body: document.body.style.overflow,
      main: main?.style.overflow,
    };

    document.body.style.overflow = "hidden";
    if (main) main.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous.body;
      if (main) main.style.overflow = previous.main ?? "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className={`relative z-10 w-full ${SIZE_CLASS[size]}`}>
        <Panel color={NESTED_PANEL_COLOR} showEmbellishments>
          {/*
            When centered, an empty column the width of the close button balances
            it on the left, so the title sits in the middle of the dialog.
          */}
          <div
            className={
              centerTitle
                ? "grid grid-cols-[2rem_1fr_2rem] items-start gap-4"
                : "flex items-start justify-between gap-4"
            }
          >
            {centerTitle && <span aria-hidden="true" />}
            <h2
              id="dialog-title"
              className={`text-xl font-semibold text-zinc-50 ${centerTitle ? "text-center" : ""}`}
            >
              {title}
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <CloseIcon fontSize="small" />
            </button>
          </div>
          <div className="mt-4 text-sm text-zinc-300">{children}</div>
        </Panel>
      </div>
    </div>
  );
}

/** The centered row of buttons (e.g. Cancel / Confirm) at the bottom of a dialog. */
export function DialogActions({ children }: { children: ReactNode }) {
  return <div className="mt-6 flex justify-center gap-6">{children}</div>;
}
