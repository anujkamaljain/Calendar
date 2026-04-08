import { MONTH_NAMES } from "@/lib/constants";
import { ChevronLeft, ChevronRight } from "@/components/ui/Icons";

interface MonthNavigationProps {
  month: number;
  year: number;
  accent: string;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function MonthNavigation({
  month,
  year,
  accent,
  onPrev,
  onNext,
  onToday,
}: MonthNavigationProps) {
  return (
    <div className="flex items-center justify-between py-2 md:py-3">
      <button
        type="button"
        onClick={onPrev}
        className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors cursor-pointer"
        aria-label="Previous month"
      >
        <ChevronLeft className="text-gray-500" />
      </button>

      <div className="flex items-center gap-2.5">
        <h3
          className="text-base md:text-lg font-bold tracking-wide transition-colors duration-300"
          style={{ color: accent }}
        >
          {MONTH_NAMES[month]} {year}
        </h3>
        <button
          type="button"
          onClick={onToday}
          className="text-[10px] md:text-[11px] px-2 py-0.5 rounded-full border border-gray-200 text-gray-400 hover:text-gray-600 hover:border-gray-300 hover:bg-gray-50 active:bg-gray-100 transition-all cursor-pointer font-medium tracking-wide uppercase"
        >
          Today
        </button>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors cursor-pointer"
        aria-label="Next month"
      >
        <ChevronRight className="text-gray-500" />
      </button>
    </div>
  );
}
