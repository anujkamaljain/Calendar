import { describe, expect, it } from "vitest";
import { MAX_NOTE_CHARS, limitNoteInput } from "@/lib/notes";

describe("notes limits", () => {
  it("caps input to max characters", () => {
    const raw = "a".repeat(MAX_NOTE_CHARS + 10);

    const limited = limitNoteInput(raw);
    expect(limited.length).toBe(MAX_NOTE_CHARS);
  });
});
