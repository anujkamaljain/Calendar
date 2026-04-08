"use client";

import type { CalendarDay } from "@/types/calendar";
import WeekdayHeader from "./WeekdayHeader";
import DayCell from "./DayCell";

interface CalendarGridProps {
  days: CalendarDay[];
  accent: string;
  accentLight: string;
  hasRange: boolean;
  checkIsStart: (date: Date) => boolean;
  checkIsEnd: (date: Date) => boolean;
  checkInRange: (date: Date) => boolean;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date) => void;
  onMouseLeave: () => void;
}

export default function CalendarGrid({
  days,
  accent,
  accentLight,
  hasRange,
  checkIsStart,
  checkIsEnd,
  checkInRange,
  onDateClick,
  onDateHover,
  onMouseLeave,
}: CalendarGridProps) {
  return (
    <div onMouseLeave={onMouseLeave}>
      <WeekdayHeader />
      <div className="grid grid-cols-7">
        {days.map((day) => (
          <DayCell
            key={day.date.getTime()}
            day={day}
            isRangeStart={checkIsStart(day.date)}
            isRangeEnd={checkIsEnd(day.date)}
            isInRange={checkInRange(day.date)}
            hasRange={hasRange}
            accent={accent}
            accentLight={accentLight}
            onClick={onDateClick}
            onHover={onDateHover}
          />
        ))}
      </div>
    </div>
  );
}
