"use client";

import { usePersistedState } from "./usePersistedState";
import type { Note } from "@/types/calendar";
import { isNoteContentValid, normalizeNoteContent } from "@/lib/notes";

function normalizeNotes(value: unknown): Note[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is Note =>
      !!item &&
      typeof item === "object" &&
      typeof (item as Note).id === "string" &&
      typeof (item as Note).date === "string" &&
      typeof (item as Note).content === "string"
  );
}

export function useNotes() {
  const [storedNotes, setNotes] = usePersistedState<Note[]>("notes", []);
  const notes = normalizeNotes(storedNotes);

  function addNote(date: string, content: string) {
    const normalized = normalizeNoteContent(content);
    if (!isNoteContentValid(normalized)) return;
    const note: Note = {
      id: crypto.randomUUID(),
      date,
      content: normalized,
    };
    setNotes((prev) => [...prev, note]);
  }

  function removeNote(id: string) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  function updateNote(id: string, content: string) {
    const normalized = normalizeNoteContent(content);
    if (!isNoteContentValid(normalized)) return;
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, content: normalized } : n))
    );
  }

  function getNotesForDate(date: string) {
    return notes.filter((n) => n.date === date);
  }

  function getNotesForMonth(year: number, month: number) {
    const prefix = `${year}-${String(month + 1).padStart(2, "0")}`;
    return notes.filter((n) => n.date.startsWith(prefix));
  }

  return {
    notes,
    addNote,
    removeNote,
    updateNote,
    getNotesForDate,
    getNotesForMonth,
  };
}
