import Link from "next/link";
import { Hero } from "@/components/site/Hero";
import { Section } from "@/components/site/Section";
import { ListingCard } from "@/components/site/ListingCard";
import { listings } from "@/listings/data";

const steps = [
  { n: "01", title: "Experience", text: "Lorem ipsum dolor sit amet, walk every room in 3D from anywhere." },
  { n: "02", title: "Shortlist", text: "Consectetur adipiscing elit, save the homes that feel right." },
  { n: "03", title: "Visit", text: "Sed do eiusmod tempor, only tour in person the ones you love." },
];

const stats = [
  ["12k+", "Virtual tours taken"],
  ["68%", "Fewer wasted visits"],
  ["4.9", "Average rating"],
  ["24h", "Avg. time to shortlist"],
];

export default function Home() {
  return (
    <>
      <Hero />
      <Section eyebrow="Featured" title="Homes you can step into">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.slice(0, 3).map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
        <Link href="/listings" className="mt-8 inline-block text-accent-b hover:underline">
          View all listings →
        </Link>
      </Section>
      <Section eyebrow="How it works" title="Three steps. Zero wasted weekends.">
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="glass rounded-2xl p-6">
              <p className="text-gradient text-3xl font-semibold">{s.n}</p>
              <h3 className="mt-3 text-xl font-medium">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 md:grid-cols-4">
          {stats.map(([v, l]) => (
            <div key={l}>
              <p className="text-gradient text-4xl font-semibold">{v}</p>
              <p className="mt-1 text-sm text-muted">{l}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <div className="bg-grid glass rounded-3xl p-10 text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">Ready to walk in?</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">Lorem ipsum dolor sit amet consectetur.</p>
          <Link href="/building/demo" className="mt-6 inline-block rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black">
            Start a 3D tour
          </Link>
        </div>
      </Section>
    </>
  );
}
