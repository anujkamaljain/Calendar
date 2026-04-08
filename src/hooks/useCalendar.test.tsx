import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useCalendar } from "@/hooks/useCalendar";

describe("useCalendar", () => {
  it("advances years without skipping across december boundaries", () => {
    const { result } = renderHook(() => useCalendar());
    const startingYear = result.current.year;

    while (result.current.month !== 11) {
      act(() => {
        result.current.goToNextMonth();
      });
    }

    act(() => {
      result.current.goToNextMonth();
    });
    expect(result.current.year).toBe(startingYear + 1);
    expect(result.current.month).toBe(0);

    for (let i = 0; i < 12; i += 1) {
      act(() => {
        result.current.goToNextMonth();
      });
    }
    expect(result.current.year).toBe(startingYear + 2);
    expect(result.current.month).toBe(0);
  });
});
