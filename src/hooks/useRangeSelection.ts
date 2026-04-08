"use client";

import { useMemo, useState } from "react";
import { usePersistedState } from "./usePersistedState";
import type { DateRange } from "@/types/calendar";
import {
  formatDateKey,
  parseDateKey,
  isSameDay,
  isInRange,
} from "@/utils/date";

function parseValidDateKey(key: string | null): Date | null {
  if (!key) return null;
  const date = parseDateKey(key);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function useRangeSelection() {
  const [range, setRange] = usePersistedState<DateRange>("date-range", {
    start: null,
    end: null,
  });
  const [hoverKey, setHoverKey] = useState<string | null>(null);

  const startDate = useMemo(() => parseValidDateKey(range.start), [range.start]);

  const endDate = useMemo(() => parseValidDateKey(range.end), [range.end]);

  const hoverDate = useMemo(() => parseValidDateKey(hoverKey), [hoverKey]);

  const isSelecting = !!startDate && !endDate;

  const effectiveStart = useMemo(() => {
    if (!startDate) return null;
    const end = endDate || hoverDate;
    if (!end) return startDate;
    return startDate <= end ? startDate : end;
  }, [startDate, endDate, hoverDate]);

  const effectiveEnd = useMemo(() => {
    if (!startDate) return null;
    const end = endDate || hoverDate;
    if (!end) return null;
    return startDate <= end ? end : startDate;
  }, [startDate, endDate, hoverDate]);

  const rangeComplete = !!startDate && !!endDate;

  const rangeCount = useMemo(() => {
    if (!effectiveStart || !effectiveEnd) return 0;
    const diff = effectiveEnd.getTime() - effectiveStart.getTime();
    return Math.round(diff / (1000 * 60 * 60 * 24)) + 1;
  }, [effectiveStart, effectiveEnd]);

  function handleDateClick(date: Date) {
    const key = formatDateKey(date);
    if (!range.start || rangeComplete) {
      setRange({ start: key, end: null });
    } else {
      if (key === range.start) {
        setRange({ start: null, end: null });
        return;
      }
      const start = parseValidDateKey(range.start);
      if (!start) {
        setRange({ start: key, end: null });
        return;
      }
      if (date < start) {
        setRange({ start: key, end: range.start });
      } else {
        setRange({ start: range.start, end: key });
      }
    }
  }

  function handleDateHover(date: Date) {
    if (isSelecting) {
      setHoverKey(formatDateKey(date));
    }
  }

  function handleMouseLeave() {
    setHoverKey(null);
  }

  function clearRange() {
    setRange({ start: null, end: null });
    setHoverKey(null);
  }

  function checkIsStart(date: Date) {
    return effectiveStart ? isSameDay(date, effectiveStart) : false;
  }

  function checkIsEnd(date: Date) {
    return effectiveEnd ? isSameDay(date, effectiveEnd) : false;
  }

  function checkInRange(date: Date) {
    return isInRange(date, effectiveStart, effectiveEnd);
  }

  return {
    range,
    startDate,
    endDate,
    effectiveStart,
    effectiveEnd,
    rangeCount,
    isSelecting,
    rangeComplete,
    handleDateClick,
    handleDateHover,
    handleMouseLeave,
    clearRange,
    checkIsStart,
    checkIsEnd,
    checkInRange,
  };
}
