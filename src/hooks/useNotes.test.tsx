import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useNotes } from "@/hooks/useNotes";
import { MAX_NOTE_CHARS } from "@/lib/notes";

describe("useNotes", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("normalizes malformed persisted notes", () => {
    window.localStorage.setItem("wall-calendar:notes", JSON.stringify({ nope: 1 }));

    const { result } = renderHook(() => useNotes());
    expect(result.current.notes).toEqual([]);
  });

  it("adds and removes notes", () => {
    const { result } = renderHook(() => useNotes());

    act(() => {
      result.current.addNote("2026-04-08", "first note");
    });

    expect(result.current.notes).toHaveLength(1);
    expect(result.current.getNotesForDate("2026-04-08")).toHaveLength(1);

    const id = result.current.notes[0].id;
    act(() => {
      result.current.removeNote(id);
    });

    expect(result.current.notes).toHaveLength(0);
  });

  it("filters notes by month", () => {
    const { result } = renderHook(() => useNotes());

    act(() => {
      result.current.addNote("2026-04-08", "april");
      result.current.addNote("2026-04-21", "april 2");
      result.current.addNote("2026-05-01", "may");
    });

    expect(result.current.getNotesForMonth(2026, 3)).toHaveLength(2);
    expect(result.current.getNotesForMonth(2026, 4)).toHaveLength(1);
  });

  it("rejects notes beyond character limit", () => {
    const { result } = renderHook(() => useNotes());
    const tooLong = "x".repeat(MAX_NOTE_CHARS + 1);

    act(() => {
      result.current.addNote("2026-04-08", tooLong);
    });

    expect(result.current.notes).toHaveLength(0);
  });

  it("normalizes repeated whitespace before save", () => {
    const { result } = renderHook(() => useNotes());

    act(() => {
      result.current.addNote("2026-04-08", "  hello   world  ");
    });

    expect(result.current.notes).toHaveLength(1);
    expect(result.current.notes[0].content).toBe("hello world");
  });
});
