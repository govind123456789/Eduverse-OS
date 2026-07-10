# EduVerse OS

An immersive, cinematic single-page scrolling experience for EduVerse — *The Operating System for Modern Education*. Built with React, Vite, Framer Motion, and Tailwind CSS. Tells the emotional story of a student's complete school day across 16 animated sections.

## Run & Operate

- `pnpm --filter @workspace/eduverse run dev` — run the EduVerse website (port assigned by workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite + Tailwind CSS v4
- Animations: Framer Motion (scroll parallax, useInView reveals, AnimatePresence)
- 2D particles: Canvas 2D API (`ParticleCanvas` component)
- No Three.js or @react-three/fiber — all 3D-like effects via CSS transforms + SVG + Canvas 2D

## Where things live

- `artifacts/eduverse/src/App.tsx` — root, imports all 16 sections
- `artifacts/eduverse/src/components/sections/` — 16 cinematic sections (Hero → Ecosystem)
- `artifacts/eduverse/src/components/` — Navbar, CustomCursor, LoadingScreen, ParticleCanvas
- `artifacts/eduverse/src/assets/` — AI-generated images (classroom.jpg, lab.jpg, cosmos.jpg)
- `artifacts/eduverse/src/index.css` — global dark theme, glass utilities, animation keyframes

## Sections

1. **Hero** — Morning sunrise, 2D particle field, animated birds, scroll parallax
2. **Bedroom** — Student waking up, sunrise window, morning checklist
3. **BusTracking** — Live animated SVG map, real-time parent alerts
4. **CampusReveal** — CSS buildings rising, trees, light rays, parallax
5. **Attendance** — Face recognition scanner, dashboard sync cascade
6. **Classroom** — Subject-switching (Science/Physics/Math/History/Language/Geography) with animated visuals
7. **PersonalAI** — Adaptive AI typewriter stream, difficulty meter
8. **Lab** — Science lab stations, safety indicators
9. **Library** — Galaxy canvas search — type a topic, the universe appears
10. **Sports** — SVG fitness rings, achievement badges, leaderboard
11. **Clubs** — 9 club cards, staggered, with membership bars
12. **TeacherStory** — RAF-animated time-saved counter, tool cards, SVG chart
13. **ParentStory** — CSS phone mockup with auto-playing notification stream
14. **PrincipalStory** — Isometric CSS campus, 6 KPI cards, live alert feed
15. **StudentGrowth** — Scroll-driven SVG timeline Grade 1 → Grade 12
16. **Ecosystem** — Constellation SVG network, ParticleCanvas finale, dual CTAs

## Design

- Dark mode only: `#050816` background, `#8B5CF6` primary, `#06B6D4` accent
- Custom cursor: dot + lagging ring (requestAnimationFrame, cleanly cancelled on unmount)
- Glass morphism: `.glass` / `.glass-strong` CSS classes with backdrop-filter
- Section reveals: `useInView` from framer-motion, once=true, margin="-15%"

## User preferences

_None recorded yet._

## Gotchas

- Never import from `@react-three/fiber` or `three` — not installed
- Asset images must be imported (e.g. `import classroomImg from '../../assets/classroom.jpg'`) not referenced via `/src/assets/...` URL strings
- TeacherStory RAF loop: always cancel with `cancelAnimationFrame(rafId)` in useEffect cleanup
- ParticleCanvas uses Canvas 2D — always cancel RAF and remove resize listener in cleanup
