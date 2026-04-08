import type { MonthTheme } from "@/types/calendar";

export const WEEKDAY_NAMES = [
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
  "SAT",
  "SUN",
] as const;

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const MONTH_THEMES: MonthTheme[] = [
  {
    gradient: "from-slate-800 via-blue-900 to-indigo-900",
    accent: "#3b82f6",
    accentLight: "#bfdbfe",
  },
  {
    gradient: "from-rose-500 via-pink-600 to-fuchsia-600",
    accent: "#ec4899",
    accentLight: "#fbcfe8",
  },
  {
    gradient: "from-emerald-500 via-green-600 to-teal-600",
    accent: "#10b981",
    accentLight: "#a7f3d0",
  },
  {
    gradient: "from-sky-400 via-blue-500 to-cyan-500",
    accent: "#0ea5e9",
    accentLight: "#bae6fd",
  },
  {
    gradient: "from-lime-500 via-green-500 to-emerald-600",
    accent: "#22c55e",
    accentLight: "#bbf7d0",
  },
  {
    gradient: "from-amber-400 via-orange-500 to-yellow-500",
    accent: "#f59e0b",
    accentLight: "#fde68a",
  },
  {
    gradient: "from-cyan-500 via-teal-500 to-blue-600",
    accent: "#06b6d4",
    accentLight: "#a5f3fc",
  },
  {
    gradient: "from-orange-500 via-red-500 to-pink-500",
    accent: "#f97316",
    accentLight: "#fed7aa",
  },
  {
    gradient: "from-amber-600 via-orange-600 to-red-600",
    accent: "#ea580c",
    accentLight: "#fdba74",
  },
  {
    gradient: "from-red-700 via-orange-600 to-amber-500",
    accent: "#dc2626",
    accentLight: "#fecaca",
  },
  {
    gradient: "from-gray-600 via-slate-600 to-zinc-700",
    accent: "#64748b",
    accentLight: "#e2e8f0",
  },
  {
    gradient: "from-blue-800 via-indigo-900 to-slate-900",
    accent: "#6366f1",
    accentLight: "#c7d2fe",
  },
];

export const MONTH_IMAGES = [
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1457269449834-928af64c684d?auto=format&fit=crop&w=1400&q=80",
];
