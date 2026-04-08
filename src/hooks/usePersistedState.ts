"use client";

import { useSyncExternalStore, useMemo } from "react";
import { saveToStorage } from "@/lib/storage";

const STORE_PREFIX = "wall-calendar";
const changeHandlers = new Map<string, Set<() => void>>();
const memoryStore = new Map<string, string>();
const volatileKeys = new Set<string>();

function emit(key: string) {
  changeHandlers.get(key)?.forEach((fn) => fn());
}

function fullKey(key: string) {
  return `${STORE_PREFIX}:${key}`;
}

function readRawValue(storageKey: string, fallbackRaw: string): string {
  try {
    const localValue = localStorage.getItem(storageKey);
    if (localValue !== null) {
      memoryStore.set(storageKey, localValue);
      volatileKeys.delete(storageKey);
      return localValue;
    }
    if (volatileKeys.has(storageKey)) {
      return memoryStore.get(storageKey) ?? fallbackRaw;
    }
    memoryStore.delete(storageKey);
    return fallbackRaw;
  } catch {}
  return memoryStore.get(storageKey) ?? fallbackRaw;
}

export function usePersistedState<T>(
  key: string,
  defaultValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const defaultRaw = useMemo(() => JSON.stringify(defaultValue), [defaultValue]);
  const fk = fullKey(key);

  function subscribe(onStoreChange: () => void) {
    if (!changeHandlers.has(key)) {
      changeHandlers.set(key, new Set());
    }
    const handlers = changeHandlers.get(key);
    handlers?.add(onStoreChange);

    const onStorage = (e: StorageEvent) => {
      if (e.key === fk) onStoreChange();
    };
    window.addEventListener("storage", onStorage);

    return () => {
      const currentHandlers = changeHandlers.get(key);
      currentHandlers?.delete(onStoreChange);
      if (currentHandlers?.size === 0) {
        changeHandlers.delete(key);
      }
      window.removeEventListener("storage", onStorage);
    };
  }

  function getSnapshot() {
    return readRawValue(fk, defaultRaw);
  }

  function getServerSnapshot() {
    return defaultRaw;
  }

  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const state = useMemo(() => {
    try {
      return JSON.parse(raw) as T;
    } catch {
      return defaultValue;
    }
  }, [defaultValue, raw]);

  function setState(value: T | ((prev: T) => T)) {
    let prev: T;
    try {
      const stored = readRawValue(fk, defaultRaw);
      prev = JSON.parse(stored) as T;
    } catch {
      prev = defaultValue;
    }
    const next = value instanceof Function ? value(prev) : value;
    let nextRaw: string;
    try {
      nextRaw = JSON.stringify(next);
    } catch {
      return;
    }
    memoryStore.set(fk, nextRaw);
    const saved = saveToStorage(key, next);
    if (saved) {
      volatileKeys.delete(fk);
    } else {
      volatileKeys.add(fk);
    }
    emit(key);
  }

  return [state, setState];
}
