export default function CalendarSpiral() {
  const rings = Array.from({ length: 15 });

  return (
    <div className="relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 w-6 h-6 rounded-full border-2 border-gray-300 bg-linear-to-b from-gray-100 to-gray-200 shadow-inner z-30" />

      <div className="flex items-end justify-center gap-[clamp(6px,2.5vw,16px)] relative z-20 px-4 sm:px-6 md:px-8 pt-5">
        {rings.map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className="w-[clamp(10px,3.2vw,17px)] h-[clamp(9px,2.8vw,14px)] rounded-t-full border-[2.5px] border-b-0"
              style={{
                borderColor: "#9ca3af",
                background:
                  "linear-gradient(180deg, #9ca3af 0%, #d1d5db 40%, #e5e7eb 100%)",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
