export function Section({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-6xl px-4 py-16 ${className}`}>
      {eyebrow && <p className="mb-2 text-xs uppercase tracking-[0.2em] text-accent-b">{eyebrow}</p>}
      {title && <h2 className="mb-8 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>}
      {children}
    </section>
  );
}
