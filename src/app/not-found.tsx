import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-muted">That page does not exist or was removed.</p>
      <Link href="/listings" className="rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black">
        Browse listings
      </Link>
    </div>
  );
}
