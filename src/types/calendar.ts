export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  dayOfMonth: number;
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
