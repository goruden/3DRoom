import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildings, getBuilding } from "@/buildings/registry";
import { getPanoBuilding, panoBuildings } from "@/buildings/pano/registry";
import { PanoTour } from "@/components/PanoTour";
import { Scene } from "@/components/Scene";
import { TourErrorBoundary } from "@/components/TourErrorBoundary";

export function generateStaticParams() {
  return [...buildings, ...panoBuildings].map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const b = getBuilding(id) ?? getPanoBuilding(id);
  return b ? { title: `${b.name} tour` } : {};
}

export default async function BuildingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const building = getBuilding(id);
  const pano = building ? undefined : getPanoBuilding(id);
  if (!building && !pano) notFound();
  return (
    <div className="relative h-screen w-screen bg-black">
      <TourErrorBoundary>
        {building ? <Scene building={building} /> : <PanoTour building={pano!} />}
      </TourErrorBoundary>
      <Link
        href="/listings"
        className="glass absolute right-4 top-4 z-50 rounded-full px-4 py-2 text-sm text-white"
      >
        ✕ Exit tour
      </Link>
    </div>
  );
}
