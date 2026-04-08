import { describe, expect, it } from "vitest";
import {
  formatDateKey,
  generateCalendarDays,
  getDaysInMonth,
  getFirstDayOfWeek,
  isInRange,
  isSameDay,
  parseDateKey,
} from "@/utils/date";

describe("date utils", () => {
  it("handles leap year month length", () => {
    expect(getDaysInMonth(2024, 1)).toBe(29);
    expect(getDaysInMonth(2023, 1)).toBe(28);
  });

  it("generates full weeks and includes current month days", () => {
    const days = generateCalendarDays(2024, 1);
    const currentMonthDays = days.filter((day) => day.isCurrentMonth);

    expect(days.length % 7).toBe(0);
    expect(days.length).toBeGreaterThanOrEqual(28);
    expect(days.length).toBeLessThanOrEqual(42);
    expect(currentMonthDays).toHaveLength(29);
  });

  it("adds holiday metadata for configured dates", () => {
    const days = generateCalendarDays(2026, 0);
    const newYearsDay = days.find(
      (day) => day.isCurrentMonth && day.dayOfMonth === 1
    );

    expect(newYearsDay?.holiday?.name).toBe("New Year's Day");
  });

  it("maps sunday to monday-first index", () => {
    const sundayIndex = getFirstDayOfWeek(2025, 5);
    expect(sundayIndex).toBe(6);
  });

  it("formats and parses date keys roundtrip", () => {
    const source = new Date(2026, 3, 8);
    const key = formatDateKey(source);
    const parsed = parseDateKey(key);

    expect(key).toBe("2026-04-08");
    expect(isSameDay(source, parsed)).toBe(true);
  });

  it("checks in-range boundaries exclusively", () => {
    const start = new Date(2026, 0, 10);
    const end = new Date(2026, 0, 15);

    expect(isInRange(new Date(2026, 0, 10), start, end)).toBe(false);
    expect(isInRange(new Date(2026, 0, 12), start, end)).toBe(true);
    expect(isInRange(new Date(2026, 0, 15), start, end)).toBe(false);
  });
});
