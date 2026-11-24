# Property Site Around 3D Tour — Design

## Intent / why
Real-looking property-selling website. Core selling point: buyers experience a property in 3D remotely before ever visiting ("experience first, visit later"). 3D tour is the marketing hook, shown to end users. Look: modern, futuristic, not a boring template.

## Goals
- Home, Listings, Listing detail, How it works, Contact pages.
- 3D tour prominent: framed live preview on home, "3D tour" badge on cards, inline tour on detail page with full-screen option.
- Lorem ipsum copy; ~8 fake properties.
- Futuristic look: dark theme, glass cards, neon gradient accent, large type, subtle scroll/hover animation.
- Fast and mobile-safe (3D lazy-loaded).

## Non-goals
- Real backend, auth, search, payments, CMS.
- Real 3D models for every property (only `demo` has a tour).
- Real AI features (any "AI match" UI is visual only, if included).

## Anti-goals
- Home page that blocks on heavy 3D load or breaks on phones.
- Generic template look.
- Breaking existing `/building/[id]` tour.

## Constraints
- Existing stack: Next 16 app router, Tailwind 4, R3F/drei, zustand. No new deps unless needed (animation via CSS first).
- Existing `Scene` takes a `Building`; reuse as-is.
- `/` currently redirects to `/building/demo`; replace with real home.

## Approaches considered
- A. 3D-first immersive (live 3D hero, scroll-driven camera): high wow, heavy, poor mobile/SEO.
- B. Classic site, tour as button: safe, fast, looks generic.
- **C. Hybrid (chosen by user):** static fast hero + one lazy-loaded framed 3D preview; tour badges/CTAs on listings; inline tour on detail.

## Design
Routes:
- `/` Home: hero (headline, CTA, framed 3D preview lazy-loaded on view/hover), featured listings, "How it works" 3 steps, stats strip, CTA footer.
- `/listings`: grid of property cards, filter toggle "3D tour only", basic type/price filters (client-side, fake data).
- `/listings/[id]`: gallery placeholders, specs, lorem description, inline tour (if `tourId` set) + full-screen link to `/building/[tourId]`; otherwise "tour coming soon".
- `/how-it-works`, `/contact` (static form, no submit backend).
- `/building/[id]` unchanged.

Data: `src/listings/` with `Listing` type (id, title, price, beds, baths, area, location, type, tourId?, accent gradient instead of photos) and ~8 entries; one has `tourId: "demo"`.

Components: `SiteHeader`, `SiteFooter`, `Hero`, `TourPreview` (dynamic import of `Scene`, `ssr:false`, intersection-triggered), `ListingCard`, `ListingFilters`, `Section`. Shared in `src/components/site/`.

Style: tokens in `globals.css` (dark bg, accent gradient, glass utility). Layout metadata updated (title/description). Route group `(site)` wraps pages with header/footer so `/building/*` stays full-screen.

## Left to builder
Exact palette, fonts, copy, animation details, placeholder imagery (CSS gradients/SVG), tests for filter logic.
