import WallCalendar from "@/components/calendar/WallCalendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-stone-100 via-stone-50 to-stone-100 py-10 md:py-20 px-4">
      <WallCalendar />
    </main>
  );
}
