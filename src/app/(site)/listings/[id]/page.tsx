import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/site/Section";
import { TourPreview } from "@/components/site/TourPreview";
import type { Metadata } from "next";
import { getListing, hasTour, listings } from "@/listings/data";

export function generateStaticParams() {
  return listings.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const l = getListing(id);
  if (!l) return {};
  return {
    title: l.title,
    description: `${l.title} in ${l.location}: ${l.beds} bd, ${l.baths} ba, ${l.area} m². Take the virtual tour.`,
    alternates: { canonical: `/listings/${l.id}` },
  };
}

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = getListing(id);
  if (!l) notFound();
  const tour = hasTour(l);
  const bg = (g: [string, string], a: number) => ({
    background: `linear-gradient(${a}deg, ${g[0]}, ${g[1]})`,
  });

  return (
    <Section>
      <Link href="/listings" className="text-sm text-muted hover:text-foreground">← All listings</Link>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="h-72 rounded-2xl md:col-span-2" style={bg(l.gradient, 135)} />
        <div className="grid gap-3">
          <div className="h-[8.4rem] rounded-2xl" style={bg(l.gradient, 45)} />
          <div className="h-[8.4rem] rounded-2xl" style={bg(l.gradient, 225)} />
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">{l.title}</h1>
          <p className="text-muted">{l.location}</p>
        </div>
        <p className="text-gradient text-4xl font-semibold">${l.price.toLocaleString("en-US")}</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[["Bedrooms", l.beds], ["Bathrooms", l.baths], ["Area", `${l.area} m²`], ["Type", l.type]].map(([k, v]) => (
          <div key={k} className="glass rounded-2xl p-4">
            <p className="text-xs uppercase tracking-wider text-muted">{k}</p>
            <p className="mt-1 text-xl capitalize">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-muted">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.
      </p>
      <h2 className="mb-4 mt-12 text-2xl font-semibold">Take the virtual tour</h2>
      {tour ? (
        <TourPreview kind={l.tour!.kind} buildingId={l.tour!.id} className="h-[420px] md:h-[520px]" />
      ) : (
        <div className="glass rounded-3xl p-10 text-center text-muted">3D tour coming soon for this property.</div>
      )}
      <Link href="/contact" className="mt-10 inline-block rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black">
        Book a visit
      </Link>
    </Section>
  );
}
