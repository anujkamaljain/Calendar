"use client";

import { useState } from "react";
import type { Note } from "@/types/calendar";
import { PlusIcon, TrashIcon } from "@/components/ui/Icons";
import {
  limitNoteInput,
  MAX_NOTE_CHARS,
  getNoteValidationError,
} from "@/lib/notes";

interface NotesPanelProps {
  dateKey: string;
  notes: Note[];
  accent: string;
  onAdd: (date: string, content: string) => void;
  onRemove: (id: string) => void;
}

export default function NotesPanel({
  dateKey,
  notes,
  accent,
  onAdd,
  onRemove,
}: NotesPanelProps) {
  const [input, setInput] = useState("");
  const charCount = input.length;
  const error = input ? getNoteValidationError(input) : null;
  const canSubmit = !error && charCount > 0;

  const handleSubmit = () => {
    if (!canSubmit) return;
    onAdd(dateKey, input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col">
      <h4 className="text-[10px] md:text-xs font-semibold text-gray-400 uppercase tracking-[0.15em] mb-2 select-none">
        Notes
      </h4>

      <div className="relative">
        <textarea
          value={input}
          onChange={(e) => setInput(limitNoteInput(e.target.value))}
          onKeyDown={handleKeyDown}
          placeholder="Write a note..."
          rows={4}
          maxLength={MAX_NOTE_CHARS}
          className="w-full text-sm text-gray-700 placeholder-gray-300 border-0 resize-none focus:ring-0 focus:outline-none p-0 bg-transparent leading-7"
          style={{
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 27px, #f3f4f6 27px, #f3f4f6 28px)",
            lineHeight: "28px",
          }}
        />
        {input.trim() && (
          <button
            type="button"
            onClick={handleSubmit}
            className="absolute bottom-2 right-0 p-1.5 rounded-full transition-all hover:scale-110 cursor-pointer disabled:opacity-40 disabled:hover:scale-100"
            style={{ color: canSubmit ? accent : "#9ca3af" }}
            aria-label="Add note"
            disabled={!canSubmit}
          >
            <PlusIcon />
          </button>
        )}
      </div>
      <div className="mt-1 grid grid-cols-[1fr_auto] items-center gap-2 text-[11px]">
        <span
          className={`min-w-0 truncate ${error ? "text-red-500" : "text-gray-400"}`}
        >
          {error ?? "Press Enter to add"}
        </span>
        <span className="text-gray-400 shrink-0 whitespace-nowrap tabular-nums">
          {charCount}/{MAX_NOTE_CHARS}
        </span>
      </div>

      {notes.length > 0 && (
        <div className="mt-5 space-y-1.5 border-t border-gray-100 pt-2 max-h-36 overflow-y-auto pr-1">
          {notes.map((note) => (
            <div
              key={note.id}
              className="group flex items-start gap-1.5 text-[13px] leading-snug animate-fade-in"
            >
              <span
                className="w-1 h-1 rounded-full mt-[7px] shrink-0 opacity-60"
                style={{ backgroundColor: accent }}
              />
              <span className="flex-1 min-w-0 text-gray-600 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
                {note.content}
              </span>
              <button
                type="button"
                onClick={() => onRemove(note.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 text-gray-300 hover:text-red-400 shrink-0 cursor-pointer"
                aria-label="Delete note"
              >
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
