import Link from "next/link";
import { TourPreview } from "./TourPreview";

export function Hero() {
  return (
    <div className="bg-grid">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-2">
        <div className="reveal">
          <p className="mb-4 inline-block rounded-full border border-white/10 px-3 py-1 text-xs text-accent-b">
            Immersive property viewing
          </p>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Walk in <span className="text-gradient">before</span> you visit.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/listings" className="rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black">
              Browse listings
            </Link>
            <Link href="/building/demo" className="glass rounded-full px-6 py-3 font-medium">
              Try a 3D tour
            </Link>
          </div>
        </div>
        <TourPreview kind="3d" buildingId="demo" className="reveal h-[360px] md:h-[440px]" />
      </div>
    </div>
  );
}
