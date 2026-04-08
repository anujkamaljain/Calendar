export const MAX_NOTE_CHARS = 50;

export function normalizeNoteContent(content: string): string {
  return content.replace(/\s+/g, " ").trim();
}

export function isNoteContentValid(content: string): boolean {
  const normalized = normalizeNoteContent(content);
  if (!normalized) return false;
  return normalized.length <= MAX_NOTE_CHARS;
}

export function getNoteValidationError(content: string): string | null {
  const normalized = normalizeNoteContent(content);
  if (!normalized) return "Note cannot be empty";
  if (normalized.length > MAX_NOTE_CHARS) {
    return `Keep note within ${MAX_NOTE_CHARS} characters`;
  }
  return null;
}

export function limitNoteInput(content: string): string {
  return content.slice(0, MAX_NOTE_CHARS);
}
