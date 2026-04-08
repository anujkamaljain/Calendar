import { describe, expect, it } from "vitest";
import { getHolidayForDate } from "@/lib/holidays";

describe("holiday utils", () => {
  it("returns holiday details for known fixed holidays", () => {
    expect(getHolidayForDate(new Date(2026, 0, 1))?.name).toBe(
      "New Year's Day"
    );
    expect(getHolidayForDate(new Date(2026, 11, 25))?.name).toBe(
      "Christmas Day"
    );
  });

  it("returns null for non-holiday and invalid dates", () => {
    expect(getHolidayForDate(new Date(2026, 0, 2))).toBeNull();
    expect(getHolidayForDate(new Date(Number.NaN))).toBeNull();
  });
});
