# Property Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Futuristic property-selling site (home, listings, listing detail, how-it-works, contact) that markets the existing 3D tour.

**Architecture:** Route group `(site)` wraps marketing pages with shared header/footer; `/building/[id]` stays outside, full-screen. Fake listing data in `src/listings/`. 3D shown via lazy-loaded `Scene` (embeddable via new `className` prop) behind an intersection trigger.

**Tech Stack:** Next 16 app router, Tailwind 4, R3F/drei, zustand, vitest.

**Spec:** `docs/superpowers/specs/2026-11-24-property-site-design.md`

## Global Constraints

- No new dependencies; animation via CSS only.
- Existing `/building/[id]` route and `Scene` full-screen default behavior must not change.
- Lorem ipsum copy; gradients/SVG instead of photos.
- ~8 fake listings; only one has `tourId: "demo"`.
- Dark theme, glass cards, neon gradient accent.
- 3D lazy-loaded (`next/dynamic`, `ssr: false`), never blocks first paint.

## Review Focus

- Filter yields zero results: show empty-state message, no crash.
- Unknown listing id: `notFound()`.
- Listing without `tourId`: "tour coming soon", no broken link.
- `tourId` that is not in the building registry: treated as no tour.
- Offscreen / mobile: preview doesn't mount 3D until visible; reduced-motion users get no animation.

---

### Task 1: Listings data and filter logic

**Files:**
- Create: `src/listings/types.ts`, `src/listings/data.ts`, `src/listings/filter.ts`
- Test: `src/listings/filter.test.ts`

**Interfaces:**
- Produces:
  - `type PropertyType = "apartment" | "house" | "villa" | "loft"`
  - `interface Listing { id: string; title: string; price: number; beds: number; baths: number; area: number; location: string; type: PropertyType; tourId?: string; gradient: [string, string] }`
  - `listings: Listing[]`; `getListing(id: string): Listing | undefined`; `hasTour(l: Listing): boolean` (true only if `tourId` exists in building registry)
  - `interface Filters { tourOnly: boolean; type: PropertyType | "all"; maxPrice: number | null }`; `filterListings(all: Listing[], f: Filters): Listing[]`

- [ ] **Step 1: Failing tests** in `filter.test.ts`: `tourOnly` returns only listings where `hasTour` is true (exactly one: id of the demo listing); `type: "villa"` returns only villas; `maxPrice: 1` returns `[]`; default filters (`tourOnly:false,type:"all",maxPrice:null`) return all; `getListing("nope")` is `undefined`; a listing with `tourId: "ghost"` has `hasTour === false`; all listing ids unique.
- [ ] **Step 2:** Run `npx vitest run src/listings` — expect FAIL (modules missing).
- [ ] **Step 3:** Implement types, `data.ts` (8 listings, lorem-ish titles, realistic prices, one with `tourId: "demo"`), `filter.ts` (`hasTour` uses `getBuilding` from `@/buildings/registry`).
- [ ] **Step 4:** Run `npx vitest run` — expect all PASS.
- [ ] **Step 5:** Commit `feat: listings data and filters`.

### Task 2: Theme tokens, layout shell, route group

**Files:**
- Modify: `src/app/globals.css`, `src/app/layout.tsx` (metadata title/description; drop Arial body font, use `--font-sans`)
- Create: `src/components/site/SiteHeader.tsx`, `src/components/site/SiteFooter.tsx`, `src/app/(site)/layout.tsx`
- Delete: `src/app/page.tsx` (moved in Task 3)

**Interfaces:**
- Produces: CSS tokens `--bg`, `--fg`, `--accent-a`, `--accent-b`; utilities `.glass`, `.text-gradient`, `.glow`, `.reveal` (fade-up, disabled under `prefers-reduced-motion`); `SiteHeader()` links Home `/`, Listings `/listings`, How it works `/how-it-works`, Contact `/contact`; `SiteFooter()`.

- [ ] **Step 1:** Add tokens/utilities to `globals.css`; always-dark palette.
- [ ] **Step 2:** Build header (sticky, glass, mobile menu via `<details>`, no JS state) and footer; `(site)/layout.tsx` renders header + children + footer.
- [ ] **Step 3:** Verify `npx tsc --noEmit` clean and `npm run build` succeeds.
- [ ] **Step 4:** Commit `feat: site theme and shell`.

### Task 3: Embeddable tour + Home page

**Files:**
- Modify: `src/components/Scene.tsx` — add optional `className?: string` prop; default stays `"relative h-screen w-screen bg-black"` so `/building/[id]` is unchanged.
- Create: `src/components/site/TourPreview.tsx`, `src/components/site/Hero.tsx`, `src/components/site/ListingCard.tsx`, `src/components/site/Section.tsx`, `src/app/(site)/page.tsx`

**Interfaces:**
- Consumes: `listings`, `hasTour`, `getBuilding("demo")`.
- Produces:
  - `TourPreview({ buildingId, className? }: {...})` client component: shows a gradient poster with "Enter 3D" button; mounts `dynamic(() => import("../Scene"), { ssr: false })` only after it intersects viewport AND user clicks/hovers the poster (poster stays on mobile until tap). Includes link to `/building/{buildingId}`.
  - `ListingCard({ listing }: { listing: Listing })` — gradient cover, price, specs, "3D tour" badge iff `hasTour`, links to `/listings/{id}`.
  - `Section({ title?, eyebrow?, children })`.

- [ ] **Step 1:** Add `className` prop to `Scene`; confirm `/building/demo` markup unchanged by default.
- [ ] **Step 2:** Build `TourPreview`; unknown `buildingId` renders poster only with no button.
- [ ] **Step 3:** Build Home: hero (headline "Walk in before you visit.", lorem sub, CTAs → `/listings` and `/building/demo`, framed `TourPreview`), featured listings (first 3, `ListingCard`), How it works 3 steps (Experience → Shortlist → Visit), stats strip, closing CTA.
- [ ] **Step 4:** Verify `npm run build`; run dev server and load `/` — page renders, no WebGL canvas in DOM until preview triggered.
- [ ] **Step 5:** Commit `feat: home page with lazy 3D preview`.

### Task 4: Listings page

**Files:**
- Create: `src/components/site/ListingFilters.tsx` (client), `src/app/(site)/listings/page.tsx`

**Interfaces:**
- Consumes: `filterListings`, `Filters`, `ListingCard`.
- Produces: `ListingFilters({ listings }: { listings: Listing[] })` — owns `Filters` state, renders controls (3D-tour-only toggle, type select, max-price select) and grid; zero results → "No properties match" message with reset button.

- [ ] **Step 1:** Implement component and page (page is server component passing `listings`).
- [ ] **Step 2:** Verify in dev: toggle "3D tour only" shows exactly one card; impossible filter shows empty state.
- [ ] **Step 3:** Commit `feat: listings page with filters`.

### Task 5: Listing detail page

**Files:**
- Create: `src/app/(site)/listings/[id]/page.tsx`

**Interfaces:**
- Consumes: `getListing`, `hasTour`, `TourPreview`, `listings` for `generateStaticParams`.

- [ ] **Step 1:** Server page: `notFound()` when `getListing` is undefined; gradient gallery placeholders, specs grid, lorem description, contact CTA. If `hasTour`: inline `TourPreview` + "Full-screen tour" link; else a "3D tour coming soon" panel.
- [ ] **Step 2:** Verify in dev: demo listing shows tour block; another listing shows coming-soon; `/listings/nope` gives 404.
- [ ] **Step 3:** Commit `feat: listing detail page`.

### Task 6: How it works + Contact

**Files:**
- Create: `src/app/(site)/how-it-works/page.tsx`, `src/app/(site)/contact/page.tsx`

- [ ] **Step 1:** How-it-works: three expanded steps, lorem copy, FAQ using `<details>`, CTA to `/listings`.
- [ ] **Step 2:** Contact: static form (name, email, message) with `onSubmit` prevented by a small client component showing a "Thanks (demo)" message; no network call.
- [ ] **Step 3:** Commit `feat: how-it-works and contact pages`.

### Task 7: Final verification

- [ ] **Step 1:** `npx vitest run` — all pass (existing + new).
- [ ] **Step 2:** `npm run lint` and `npm run build` — clean.
- [ ] **Step 3:** In dev, click through every route incl. `/building/demo` still works full-screen; check at ~375px width for no horizontal scroll.
- [ ] **Step 4:** Commit any fixes `chore: polish`.

---

## Self-review

- Spec coverage: pages (T3–T6), tour hooks (T3, T5), listings data (T1), theme (T2), route group keeps `/building/*` full-screen (T2/T3), lazy 3D (T3). Gaps: none.
- Types: `Listing`, `Filters`, `hasTour`, `TourPreview` names consistent across tasks.
