import type { HolidayInfo } from "@/types/calendar";

type FixedHolidayRule = {
  name: string;
  month: number;
  day: number;
};

const FIXED_HOLIDAY_RULES: FixedHolidayRule[] = [
  { name: "New Year's Day", month: 1, day: 1 },
  { name: "Labor Day", month: 5, day: 1 },
  { name: "Independence Day", month: 7, day: 4 },
  { name: "Christmas Day", month: 12, day: 25 },
  {name: "Gandhi Jyanti", month: 10, day: 2}
];

const HOLIDAY_MAP = new Map<string, HolidayInfo>(
  FIXED_HOLIDAY_RULES.filter(isValidFixedRule).map((rule) => [
    getMonthDayKey(rule.month, rule.day),
    { name: rule.name.trim() },
  ])
);

export function getHolidayForDate(date: Date): HolidayInfo | null {
  if (!isValidDate(date)) return null;

  const key = getMonthDayKey(date.getMonth() + 1, date.getDate());
  return HOLIDAY_MAP.get(key) ?? null;
}

function getMonthDayKey(month: number, day: number): string {
  return `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function isValidDate(date: Date): boolean {
  return Number.isFinite(date.getTime());
}

function isValidFixedRule(rule: FixedHolidayRule): boolean {
  if (!rule.name || !rule.name.trim()) return false;
  if (!Number.isInteger(rule.month) || !Number.isInteger(rule.day)) return false;
  if (rule.month < 1 || rule.month > 12) return false;
  return rule.day >= 1 && rule.day <= daysInMonth(rule.month);
}

function daysInMonth(month: number): number {
  switch (month) {
    case 2:
      return 29;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}
