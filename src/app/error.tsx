"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-20 sm:px-6 lg:px-8">
      <div className="glass w-full max-w-md rounded-3xl p-8 text-center md:p-10">
        <h1 className="font-heading text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl">
          Something <span className="text-gradient">went wrong.</span>
        </h1>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="bg-gradient-primary inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 font-sans text-sm font-medium text-foreground transition duration-300 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-6 py-3 font-sans text-sm font-medium transition duration-300 hover:border-violet-400/40 hover:bg-white/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
