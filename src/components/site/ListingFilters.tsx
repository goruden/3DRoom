"use client";
import { useState } from "react";
import { filterListings, type Filters } from "@/listings/filter";
import type { Listing } from "@/listings/types";
import { ListingCard } from "./ListingCard";

const initial: Filters = { tourOnly: false, type: "all", maxPrice: null };
const select = "glass rounded-full bg-transparent px-4 py-2 text-sm [&>option]:bg-black";

export function ListingFilters({ listings }: { listings: Listing[] }) {
  const [f, setF] = useState<Filters>(initial);
  const results = filterListings(listings, f);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setF({ ...f, tourOnly: !f.tourOnly })}
          aria-pressed={f.tourOnly}
          className={`rounded-full px-4 py-2 text-sm font-medium ${
            f.tourOnly ? "bg-gradient-to-r from-accent-a to-accent-b text-black" : "glass"
          }`}
        >
          ● 3D tour only
        </button>
        <select
          aria-label="Property type"
          className={select}
          value={f.type}
          onChange={(e) => setF({ ...f, type: e.target.value as Filters["type"] })}
        >
          <option value="all">All types</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="villa">Villa</option>
          <option value="loft">Loft</option>
        </select>
        <select
          aria-label="Max price"
          className={select}
          value={f.maxPrice ?? ""}
          onChange={(e) => setF({ ...f, maxPrice: e.target.value ? Number(e.target.value) : null })}
        >
          <option value="">Any price</option>
          <option value="400000">Up to $400k</option>
          <option value="700000">Up to $700k</option>
          <option value="1000000">Up to $1M</option>
        </select>
      </div>
      {results.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center">
          <p className="text-lg">No properties match.</p>
          <button onClick={() => setF(initial)} className="mt-4 text-accent-b hover:underline">
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </>
  );
}
