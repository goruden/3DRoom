import Link from "next/link";
import { hasTour } from "@/listings/data";
import type { Listing } from "@/listings/types";

export function ListingCard({ listing: l }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${l.id}`}
      className="glass group block overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:glow"
    >
      <div
        className="relative h-48"
        style={{ background: `linear-gradient(135deg, ${l.gradient[0]}, ${l.gradient[1]})` }}
      >
        {hasTour(l) && (
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium backdrop-blur">
            ● {l.tour!.label}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xl font-semibold">${l.price.toLocaleString("en-US")}</p>
        <h3 className="mt-1 font-medium">{l.title}</h3>
        <p className="text-sm text-muted">{l.location}</p>
        <p className="mt-3 text-sm text-muted">
          {l.beds} bd · {l.baths} ba · {l.area} m²
        </p>
      </div>
    </Link>
  );
}
