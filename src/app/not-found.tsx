import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-20 sm:px-6 lg:px-8">
      <div className="glass w-full max-w-md rounded-3xl p-8 text-center md:p-10">
        <p className="font-heading text-7xl leading-none font-bold tracking-tight">
          <span className="text-gradient">404</span>
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          This page doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="bg-gradient-primary mt-8 inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 font-sans text-sm font-medium text-foreground transition duration-300 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
