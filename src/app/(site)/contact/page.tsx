import { Section } from "@/components/site/Section";
import { ContactForm } from "@/components/site/ContactForm";

export const metadata = { title: "Contact — Nexora" };

export default function ContactPage() {
  return (
    <Section eyebrow="Contact" title="Talk to us">
      <p className="mb-8 max-w-md text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <ContactForm />
    </Section>
  );
}
