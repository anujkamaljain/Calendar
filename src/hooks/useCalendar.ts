"use client";

import { useState, useMemo } from "react";
import { generateCalendarDays } from "@/utils/date";

export function useCalendar() {
  const now = new Date();
  const [current, setCurrent] = useState(
    new Date(now.getFullYear(), now.getMonth(), 1)
  );
  const [direction, setDirection] = useState(0);

  const year = current.getFullYear();
  const month = current.getMonth();

  const days = useMemo(
    () => generateCalendarDays(year, month),
    [year, month]
  );

  function goToPrevMonth() {
    setDirection(-1);
    setCurrent((value) => {
      const next = new Date(value);
      next.setMonth(next.getMonth() - 1);
      return next;
    });
  }

  function goToNextMonth() {
    setDirection(1);
    setCurrent((value) => {
      const next = new Date(value);
      next.setMonth(next.getMonth() + 1);
      return next;
    });
  }

  function goToToday() {
    const today = new Date();
    setDirection(0);
    setCurrent(new Date(today.getFullYear(), today.getMonth(), 1));
  }

  return {
    year,
    month,
    days,
    direction,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
  };
}
