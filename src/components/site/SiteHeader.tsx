import Link from "next/link";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          <span className="text-gradient">Nexora</span>
        </Link>
        <nav className="hidden gap-8 text-sm text-muted md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/building/demo"
          className="hidden rounded-full bg-gradient-to-r from-accent-a to-accent-b px-4 py-2 text-sm font-medium text-black md:block"
        >
          Try 3D tour
        </Link>
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-white/10 px-3 py-1.5 text-sm">
            Menu
          </summary>
          <nav className="glass absolute right-0 mt-2 flex w-48 flex-col gap-1 rounded-xl p-2 text-sm">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 hover:bg-white/10">
                {l.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
