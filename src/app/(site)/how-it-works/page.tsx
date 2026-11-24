import Link from "next/link";
import { Section } from "@/components/site/Section";

export const metadata = { title: "How it works — Nexora" };

const steps = [
  ["Experience", "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Walk through every room in immersive 3D."],
  ["Shortlist", "Sed do eiusmod tempor incididunt ut labore. Compare the homes that feel right to you."],
  ["Visit", "Ut enim ad minim veniam. Book an in-person visit only for the places you already love."],
];
const faqs = [
  ["Do I need special hardware?", "Lorem ipsum dolor sit amet. A normal browser is enough."],
  ["Are all listings available in 3D?", "Consectetur adipiscing elit. More are added every week."],
  ["Can I still visit in person?", "Sed do eiusmod tempor. Of course, book a visit any time."],
];

export default function HowItWorks() {
  return (
    <Section eyebrow="How it works" title="Buy with confidence, from your couch">
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map(([t, d], i) => (
          <div key={t} className="glass rounded-2xl p-6">
            <p className="text-gradient text-4xl font-semibold">0{i + 1}</p>
            <h3 className="mt-3 text-xl font-medium">{t}</h3>
            <p className="mt-2 text-muted">{d}</p>
          </div>
        ))}
      </div>
      <h2 className="mb-4 mt-16 text-2xl font-semibold">FAQ</h2>
      <div className="grid gap-3">
        {faqs.map(([q, a]) => (
          <details key={q} className="glass rounded-2xl p-5">
            <summary className="cursor-pointer font-medium">{q}</summary>
            <p className="mt-2 text-muted">{a}</p>
          </details>
        ))}
      </div>
      <Link href="/listings" className="mt-10 inline-block rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black">
        Browse listings
      </Link>
    </Section>
  );
}
