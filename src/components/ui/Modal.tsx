"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
  closeLabel: string;
  position?: "center" | "top";
};

/** Native <dialog> wrapper: built-in focus trap, Esc to close and top-layer rendering. */
export function Modal({ open, onClose, labelledBy, children, className = "", closeLabel, position = "center" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`ov-dialog m-auto w-[calc(100%-2rem)] max-w-lg overflow-visible bg-transparent p-0 backdrop:bg-slate-900/45 backdrop:backdrop-blur-[2px] ${
        position === "top" ? "mt-[12vh]" : ""
      } ${className}`}
    >
      <div className="relative rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="size-4" aria-hidden />
        </button>
        {children}
      </div>
    </dialog>
  );
}
