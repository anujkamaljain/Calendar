import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { usePersistedState } from "@/hooks/usePersistedState";

describe("usePersistedState", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("returns default value for malformed stored JSON", () => {
    window.localStorage.setItem("wall-calendar:bad-json", "{nope");

    const { result } = renderHook(() =>
      usePersistedState("bad-json", { count: 2 })
    );

    expect(result.current[0]).toEqual({ count: 2 });
  });

  it("persists and reads back updates", () => {
    const { result } = renderHook(() => usePersistedState("counter", 0));

    act(() => {
      result.current[1](1);
    });
    expect(result.current[0]).toBe(1);

    act(() => {
      result.current[1]((prev) => prev + 2);
    });
    expect(result.current[0]).toBe(3);
    expect(window.localStorage.getItem("wall-calendar:counter")).toBe("3");
  });

  it("keeps working when localStorage writes fail", () => {
    const setItemSpy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("quota exceeded");
      });

    const { result } = renderHook(() =>
      usePersistedState("memory-fallback", { ok: false })
    );

    act(() => {
      result.current[1]({ ok: true });
    });

    expect(result.current[0]).toEqual({ ok: true });
    expect(setItemSpy).toHaveBeenCalled();
  });
});
