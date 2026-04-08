export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  dayOfMonth: number;
  holiday: HolidayInfo | null;
}

export interface HolidayInfo {
  name: string;
}

export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface Note {
  id: string;
  date: string;
  content: string;
}

export interface MonthTheme {
  gradient: string;
  accent: string;
  accentLight: string;
}
