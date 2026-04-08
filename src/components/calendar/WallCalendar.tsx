"use client";

import { useMemo } from "react";
import { useCalendar } from "@/hooks/useCalendar";
import { useRangeSelection } from "@/hooks/useRangeSelection";
import { useNotes } from "@/hooks/useNotes";
import { MONTH_THEMES } from "@/lib/constants";
import { formatDateKey } from "@/utils/date";
import { cn } from "@/utils/cn";
import CalendarSpiral from "./CalendarSpiral";
import HeroSection from "./HeroSection";
import MonthNavigation from "./MonthNavigation";
import RangeInfo from "./RangeInfo";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";

export default function WallCalendar() {
  const {
    year,
    month,
    days,
    direction,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
  } = useCalendar();

  const {
    startDate,
    endDate,
    effectiveStart,
    effectiveEnd,
    rangeCount,
    isSelecting,
    handleDateClick,
    handleDateHover,
    handleMouseLeave,
    clearRange,
    checkIsStart,
    checkIsEnd,
    checkInRange,
  } = useRangeSelection();

  const { addNote, removeNote, getNotesForDate, getNotesForMonth } =
    useNotes();

  const theme = MONTH_THEMES[month];

  const hasRange = useMemo(
    () =>
      !!effectiveStart &&
      !!effectiveEnd &&
      effectiveStart.getTime() !== effectiveEnd.getTime(),
    [effectiveStart, effectiveEnd]
  );

  const notesDateKey = useMemo(
    () =>
      startDate
        ? formatDateKey(startDate)
        : formatDateKey(new Date(year, month, 1)),
    [startDate, year, month]
  );

  const displayNotes = useMemo(
    () =>
      startDate
        ? getNotesForDate(formatDateKey(startDate))
        : getNotesForMonth(year, month),
    [startDate, year, month, getNotesForDate, getNotesForMonth]
  );

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <CalendarSpiral />

      <div
        className="bg-white overflow-hidden rounded-b-2xl"
        style={{
          boxShadow:
            "0 25px 60px -12px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.03)",
        }}
      >
        <HeroSection month={month} year={year} />

        <div className="px-4 sm:px-5 md:px-6 pb-5 md:pb-6 pt-1">
          <MonthNavigation
            month={month}
            year={year}
            accent={theme.accent}
            onPrev={goToPrevMonth}
            onNext={goToNextMonth}
            onToday={goToToday}
          />

          <RangeInfo
            startDate={startDate}
            endDate={endDate}
            rangeCount={rangeCount}
            isSelecting={isSelecting}
            accent={theme.accent}
            onClear={clearRange}
          />

          <div className="flex flex-col md:flex-row gap-4 md:gap-5 mt-1">
            <div className="order-2 md:order-1 md:w-[23%] md:min-w-[140px] md:border-r md:border-gray-100 md:pr-4">
              <NotesPanel
                dateKey={notesDateKey}
                notes={displayNotes}
                accent={theme.accent}
                onAdd={addNote}
                onRemove={removeNote}
              />
            </div>

            <div className="order-1 md:order-2 md:flex-1 overflow-hidden">
              <div
                key={`${year}-${month}`}
                className={cn(
                  direction > 0 && "animate-slide-in-right",
                  direction < 0 && "animate-slide-in-left",
                  direction === 0 && "animate-fade-in"
                )}
              >
                <CalendarGrid
                  days={days}
                  accent={theme.accent}
                  accentLight={theme.accentLight}
                  hasRange={hasRange}
                  checkIsStart={checkIsStart}
                  checkIsEnd={checkIsEnd}
                  checkInRange={checkInRange}
                  onDateClick={handleDateClick}
                  onDateHover={handleDateHover}
                  onMouseLeave={handleMouseLeave}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
