import { WEEKDAY_NAMES } from "@/lib/constants";
import { cn } from "@/utils/cn";

export default function WeekdayHeader() {
  return (
    <div className="grid grid-cols-7 border-b border-gray-100 mb-0.5">
      {WEEKDAY_NAMES.map((day, i) => (
        <div
          key={day}
          className={cn(
            "text-[10px] md:text-xs font-semibold text-center py-2 uppercase tracking-wider select-none",
            i >= 5 ? "text-blue-500" : "text-gray-400"
          )}
        >
          {day}
        </div>
      ))}
    </div>
  );
}
