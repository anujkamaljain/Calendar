"use client";

import type { CalendarDay } from "@/types/calendar";
import { cn } from "@/utils/cn";

interface DayCellProps {
  day: CalendarDay;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  hasRange: boolean;
  accent: string;
  accentLight: string;
  onClick: (date: Date) => void;
  onHover: (date: Date) => void;
}

export default function DayCell({
  day,
  isRangeStart,
  isRangeEnd,
  isInRange,
  hasRange,
  accent,
  accentLight,
  onClick,
  onHover,
}: DayCellProps) {
  if (!day.isCurrentMonth) {
    return <div className="h-10 md:h-11" aria-hidden />;
  }

  const holidayName = day.holiday?.name?.trim() ?? "";
  const hasHoliday = holidayName.length > 0;
  const isEndpoint = isRangeStart || isRangeEnd;
  const showStartBand = isRangeStart && !isRangeEnd && hasRange;
  const showEndBand = isRangeEnd && !isRangeStart && hasRange;
  const showFullBand = isInRange;

  return (
    <button
      type="button"
      onClick={() => onClick(day.date)}
      onMouseEnter={() => onHover(day.date)}
      className={cn(
        "relative h-10 md:h-11 flex items-center justify-center text-sm cursor-pointer select-none",
        "transition-all duration-150 ease-out",
        !isEndpoint && !isInRange && "hover:bg-gray-100/70 rounded-lg",
        !isEndpoint &&
          !isInRange &&
          "active:scale-[0.92] active:bg-gray-200/50",
        day.isWeekend && !isEndpoint && "text-blue-500",
        day.isToday && !isEndpoint && "font-bold"
      )}
      aria-label={
        hasHoliday
          ? `${day.dayOfMonth}, Holiday: ${holidayName}`
          : `${day.dayOfMonth}`
      }
      aria-pressed={isEndpoint}
      title={hasHoliday ? holidayName : undefined}
    >
      {showStartBand && (
        <span
          className="absolute inset-y-[5px] right-0 w-1/2 transition-colors duration-200"
          style={{ backgroundColor: accentLight }}
        />
      )}

      {showEndBand && (
        <span
          className="absolute inset-y-[5px] left-0 w-1/2 transition-colors duration-200"
          style={{ backgroundColor: accentLight }}
        />
      )}

      {showFullBand && (
        <span
          className="absolute inset-y-[5px] inset-x-0 transition-colors duration-200"
          style={{ backgroundColor: accentLight }}
        />
      )}

      {isEndpoint && (
        <span
          className="absolute inset-[5px] rounded-full shadow-sm animate-scale-in"
          style={{ backgroundColor: accent }}
        />
      )}

      {day.isToday && !isEndpoint && (
        <span
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
          style={{ backgroundColor: accent }}
        />
      )}

      <span
        className={cn(
          "relative z-10 text-[13px] md:text-sm tabular-nums",
          isEndpoint && "text-white font-semibold",
          isInRange && !isEndpoint && "font-medium"
        )}
      >
        {day.dayOfMonth}
      </span>

      {hasHoliday && (
        <span
          className="absolute top-1.5 right-1.5 z-20 w-1.5 h-1.5 rounded-full ring-1 ring-white/80"
          style={{ backgroundColor: isEndpoint ? "#ffffff" : accent }}
          aria-hidden
        />
      )}
    </button>
  );
}
