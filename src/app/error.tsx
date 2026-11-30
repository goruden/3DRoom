"use client";
import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted">Please try again.</p>
      <button onClick={() => retry()} className="rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black">
        Try again
      </button>
    </div>
  );
}
