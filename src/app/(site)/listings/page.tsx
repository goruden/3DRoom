import { Section } from "@/components/site/Section";
import { ListingFilters } from "@/components/site/ListingFilters";
import { listings } from "@/listings/data";

export const metadata = { title: "Listings — Nexora" };

export default function ListingsPage() {
  return (
    <Section eyebrow="Listings" title="Find your next home">
      <ListingFilters listings={listings} />
    </Section>
  );
}
