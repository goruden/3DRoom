import { notFound } from "next/navigation";
import { buildings, getBuilding } from "@/buildings/registry";
import { Scene } from "@/components/Scene";

export function generateStaticParams() {
  return buildings.map((b) => ({ id: b.id }));
}

export default async function BuildingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const building = getBuilding(id);
  if (!building) notFound();
  return <Scene building={building} />;
}
