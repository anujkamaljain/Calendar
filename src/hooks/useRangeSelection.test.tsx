import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useRangeSelection } from "@/hooks/useRangeSelection";
import { formatDateKey } from "@/utils/date";

describe("useRangeSelection", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("sets start date then completes range on second click", () => {
    const { result } = renderHook(() => useRangeSelection());
    const d1 = new Date(2026, 3, 8);
    const d2 = new Date(2026, 3, 11);

    act(() => {
      result.current.handleDateClick(d1);
    });
    expect(result.current.range.start).toBe("2026-04-08");
    expect(result.current.range.end).toBeNull();
    expect(result.current.isSelecting).toBe(true);

    act(() => {
      result.current.handleDateClick(d2);
    });
    expect(result.current.range.start).toBe("2026-04-08");
    expect(result.current.range.end).toBe("2026-04-11");
    expect(result.current.rangeCount).toBe(4);
  });

  it("normalizes order when second click is before start", () => {
    const { result } = renderHook(() => useRangeSelection());
    const late = new Date(2026, 8, 20);
    const early = new Date(2026, 8, 13);

    act(() => {
      result.current.handleDateClick(late);
    });
    act(() => {
      result.current.handleDateClick(early);
    });

    expect(result.current.range.start).toBe("2026-09-13");
    expect(result.current.range.end).toBe("2026-09-20");
  });

  it("clears selection when clicking start date again while selecting", () => {
    const { result } = renderHook(() => useRangeSelection());
    const d1 = new Date(2026, 6, 1);

    act(() => {
      result.current.handleDateClick(d1);
    });
    act(() => {
      result.current.handleDateClick(d1);
    });

    expect(result.current.range.start).toBeNull();
    expect(result.current.range.end).toBeNull();
  });

  it("uses hover preview while selecting", () => {
    const { result } = renderHook(() => useRangeSelection());
    const start = new Date(2026, 4, 10);
    const hover = new Date(2026, 4, 12);

    act(() => {
      result.current.handleDateClick(start);
    });
    act(() => {
      result.current.handleDateHover(hover);
    });

    expect(result.current.checkIsStart(start)).toBe(true);
    expect(result.current.checkIsEnd(hover)).toBe(true);
    expect(result.current.checkInRange(new Date(2026, 4, 11))).toBe(true);
    expect(result.current.rangeCount).toBe(3);
  });

  it("gracefully handles malformed persisted range values", () => {
    window.localStorage.setItem(
      "wall-calendar:date-range",
      JSON.stringify({ start: "bad-date", end: "2026-02-03" })
    );

    const { result } = renderHook(() => useRangeSelection());

    expect(result.current.startDate).toBeNull();
    expect(result.current.endDate).not.toBeNull();

    act(() => {
      result.current.handleDateClick(new Date(2026, 1, 5));
    });

    expect(result.current.range.start).toBe(formatDateKey(new Date(2026, 1, 5)));
    expect(result.current.range.end).toBeNull();
  });
});
