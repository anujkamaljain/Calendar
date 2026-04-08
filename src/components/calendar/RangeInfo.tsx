import { formatDisplayDate } from "@/utils/date";
import { XIcon } from "@/components/ui/Icons";

interface RangeInfoProps {
  startDate: Date | null;
  endDate: Date | null;
  rangeCount: number;
  isSelecting: boolean;
  accent: string;
  onClear: () => void;
}

export default function RangeInfo({
  startDate,
  endDate,
  rangeCount,
  isSelecting,
  accent,
  onClear,
}: RangeInfoProps) {
  if (!startDate) return null;

  return (
    <div className="flex items-center gap-2 text-xs py-2 px-1 animate-fade-in">
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: accent }}
      />
      <span className="text-gray-500 truncate">
        {formatDisplayDate(startDate)}
        {endDate && ` — ${formatDisplayDate(endDate)}`}
        {endDate && (
          <span className="font-medium text-gray-700">
            {" "}
            ({rangeCount} {rangeCount === 1 ? "day" : "days"})
          </span>
        )}
        {isSelecting && (
          <span className="text-gray-400 italic"> — select end date</span>
        )}
      </span>
      <button
        type="button"
        onClick={onClear}
        className="ml-auto p-1 text-gray-300 hover:text-gray-500 transition-colors shrink-0"
        aria-label="Clear selection"
      >
        <XIcon />
      </button>
    </div>
  );
}
