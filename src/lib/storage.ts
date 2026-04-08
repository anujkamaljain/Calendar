const PREFIX = "wall-calendar";

function key(name: string): string {
  return `${PREFIX}:${name}`;
}

export function loadFromStorage<T>(name: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key(name));
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(name: string, value: T): boolean {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(key(name), JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
