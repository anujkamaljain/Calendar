# Wall Calendar

An interactive wall calendar component built with Next.js that mimics a physical wall calendar aesthetic while being fully functional and responsive.

## Preview

The calendar features:
- Spiral binding and pin hole decoration
- Month-themed hero section with gradient backgrounds and Unsplash photography
- Blue accent shape with year/month overlay
- Smooth wave divider between hero and calendar body
- Date range selection with continuous visual bands
- Ruled-paper notes section with localStorage persistence
- Unique color theme per month

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS 4**
- **clsx + tailwind-merge** — conditional class composition
- **ESLint + Prettier** — code quality

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page (renders WallCalendar)
│   └── globals.css         # Tailwind config, animations, base styles
│
├── components/
│   ├── calendar/           # Calendar-specific components
│   │   ├── WallCalendar    # Main orchestrator component
│   │   ├── CalendarSpiral  # Spiral binding + pin hole decoration
│   │   ├── HeroSection     # Gradient hero with image, accent shape, wave
│   │   ├── MonthNavigation # Prev/next month controls + Today button
│   │   ├── RangeInfo       # Selected range display bar
│   │   ├── CalendarGrid    # Grid composition (header + cells)
│   │   ├── WeekdayHeader   # MON-SUN column headers
│   │   ├── DayCell         # Individual day with all selection states
│   │   └── NotesPanel      # Ruled-paper notes area
│   └── ui/
│       └── Icons           # Inline SVG icon components
│
├── hooks/
│   ├── useCalendar         # Month/year navigation state
│   ├── useRangeSelection   # Date range selection + hover preview
│   ├── useNotes            # Notes CRUD operations
│   └── usePersistedState   # localStorage sync via useSyncExternalStore
│
├── utils/
│   ├── cn                  # clsx + tailwind-merge utility
│   └── date                # Date math (calendar generation, formatting)
│
├── lib/
│   ├── constants           # Month themes, images, weekday names
│   └── storage             # localStorage read/write helpers
│
└── types/
    └── calendar            # TypeScript interfaces
```

## Design Decisions

### State Management

All state lives in custom hooks with clean separation:
- `useCalendar` — month/year navigation with directional tracking for animations
- `useRangeSelection` — date range with hover preview using effective start/end computation
- `useNotes` — CRUD for date-tagged notes
- `usePersistedState` — built on `useSyncExternalStore` for SSR-safe localStorage synchronization without hydration mismatches

### Range Selection UX

The range selector implements a two-click flow:
1. First click sets the start date
2. Second click sets the end date (auto-corrects if before start)
3. Clicking the start date again clears the selection
4. While selecting, hovering over dates shows a live preview of the range

Visual states include: start/end circles with accent color, continuous light bands connecting the range, and half-bands on endpoints for seamless flow.

### Wall Calendar Aesthetic

The design closely follows the physical wall calendar reference:
- **Spiral binding** — CSS half-rings positioned above the calendar edge
- **Pin hole** — circular element at top center for hanging
- **Hero section** — month-themed gradient with layered mountain silhouette SVG, a blue accent shape for year/month display, and a smooth wave divider
- **Notes area** — ruled-paper background using `repeating-linear-gradient`
- **Card shadow** — deep shadow to simulate depth and hanging effect

### Responsive Strategy

- **Desktop (768px+)**: Notes panel on the left (22% width) with a separator, calendar grid on the right
- **Mobile**: Grid first, notes section below
- All interactive elements sized for touch targets (44px+ tap areas)

### Animation System

CSS-only animations defined in Tailwind v4's `@theme`:
- `slide-in-right` / `slide-in-left` — directional month transitions
- `fade-in` — general entrance animation
- `scale-in` — endpoint selection pop

Grid direction is tracked in `useCalendar` to apply the correct slide animation when navigating months.

### Month Themes

Each month has a unique visual identity:
- Custom gradient palette for the hero section
- Accent color used throughout (navigation title, range highlights, today indicator, notes)
- Stronger `accentLight` colors for clearly visible range bands

## Deployment

The project is configured for zero-config deployment on Vercel:

```bash
npm run build
```

Or connect the repository to [Vercel](https://vercel.com) for automatic deployments.
