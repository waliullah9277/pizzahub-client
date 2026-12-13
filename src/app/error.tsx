"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FFF7F5] px-4 text-center">
      <h1 className="font-heading text-3xl">Something went wrong</h1>

      <p className="mt-3 max-w-md text-muted-foreground">
        An unexpected error occurred. Please try again.
      </p>

      <div className="mt-8 flex gap-3">
        <button
          onClick={reset}
          className="rounded-lg bg-primary px-6 py-3 font-medium text-white transition hover:opacity-90"
        >
          Try again
        </button>

        <Link
          href="/"
          className="rounded-lg border px-6 py-3 font-medium transition hover:bg-white"
        >
          Home
        </Link>
      </div>
    </section>
  );
}
