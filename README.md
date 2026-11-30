# Nexora — virtual property tours

Next.js 16 site for property listings with three tour types:

| Type | Source | Viewer |
|---|---|---|
| 3D model rooms | `src/buildings/` | react-three-fiber (`Scene`) |
| 360° photos | `src/buildings/pano/photo.ts` | Photo Sphere Viewer (`PanoTour`) |
| 360° sample | `src/buildings/pano/sample.ts` | Photo Sphere Viewer (`PanoTour`) |

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm test && npm run build
```

## Configure

Copy `.env.example` to `.env.local`.

- `NEXT_PUBLIC_SITE_URL` — public origin, used for canonical URLs, sitemap, robots.
- `CONTACT_WEBHOOK_URL` — `/api/contact` forwards `{name,email,message,receivedAt}` as JSON POST here. Without it the form returns 503.

## Add content

- **Listing:** add to `src/listings/data.ts`; set `tour: { kind, id, label }` to attach a tour.
- **360° tour:** add a `PanoBuilding` under `src/buildings/pano/`, register it in `registry.ts`. Images are equirectangular 2:1 (4096×2048 recommended, WebP/JPG), put in `public/`. `links[].yaw` is degrees from image centre where the door arrow sits. Non-2:1 images need `crop`.
  Optional floor plan: set `floorPlan` (image + pixel size) and each room's `plan: {x, y}` in pixels. Plan up = yaw 0, right = yaw 90, so draw the plan with north matching the photo's centre direction.
- **3D building:** see `src/buildings/types.ts` and `demo/building.ts`.

## Deploy

Any Node 20.9+ host (`npm run build && npm start`) or Vercel. CI runs lint, typecheck, tests, build (`.github/workflows/ci.yml`).
