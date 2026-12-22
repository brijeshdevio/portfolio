import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";

import { socialMeta } from "@/components/social-icons";
import { profile } from "@/content/profile";

function CodeValue({ value }: { value: string | readonly string[] | boolean }) {
  if (typeof value === "boolean") {
    return <span className="text-foreground">{String(value)}</span>;
  }

  if (typeof value === "string") {
    return <span className="text-cyan-300">&quot;{value}&quot;</span>;
  }

  return (
    <>
      <span className="text-foreground">[</span>
      <span className="text-cyan-300">
        {value.map((item) => `"${item}"`).join(", ")}
      </span>
      <span className="text-foreground">]</span>
    </>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-x-clip pt-32 pb-20 md:pt-36 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute top-0 -left-32 -z-10 size-[24rem] max-w-full"
      />
      <div
        aria-hidden="true"
        className="glow-cyan pointer-events-none absolute top-1/4 -right-32 -z-10 size-[28rem] max-w-full"
      />

      <div className="mx-auto grid w-full max-w-6xl min-w-0 items-center gap-8 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-8">
        <div className="min-w-0">
          <div className="glass mb-6 inline-flex max-w-full items-center gap-2 rounded-full px-4 py-2">
            <span className="inline-flex size-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
            <span className="truncate font-mono text-xs text-muted-foreground sm:text-sm">
              {profile.status}
            </span>
          </div>

          <h1 className="font-heading text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            <span className="block">
              {profile.greeting} {profile.name}
            </span>
            <span className="mt-3 block">
              {profile.heroRoleLead}{" "}
              <span className="text-gradient">{profile.heroRoleHighlight}</span>
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="#work"
              className="bg-gradient-primary inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-medium text-foreground transition duration-300 hover:gap-3 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              {profile.viewWorkLabel}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-sans text-sm font-medium transition duration-300 hover:border-violet-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Download aria-hidden="true" className="size-4" />
              {profile.downloadResumeLabel}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {profile.socials
              .filter((social) => social.url !== "#")
              .map((social) => {
                const { icon: Icon, ariaLabel } = socialMeta[social.label];

                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ariaLabel}
                    className="glass inline-flex size-11 items-center justify-center rounded-full transition duration-300 hover:border-violet-400/40 hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </a>
                );
              })}
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            <span>{profile.location}</span>
          </p>
        </div>

        <div className="relative mx-auto mt-12 w-full max-w-xl min-w-0 lg:mt-0 lg:py-8">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 hidden rotate-6 rounded-2xl border border-violet-400/20 sm:block"
            />
            <div className="glass glass-hover rotate-0 rounded-2xl p-6 transition-transform duration-300 md:p-8 lg:rotate-1 lg:hover:rotate-0">
            <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-4">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-red-400/70"
              />
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-yellow-400/70"
              />
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-green-400/70"
              />
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                {profile.codeCard.fileName}
              </span>
            </div>

            <pre className="overflow-x-auto font-mono text-xs leading-relaxed sm:text-sm">
              <code>
                <span className="text-violet-300">
                  {profile.codeCard.declaration}
                </span>
                {"\n"}
                {profile.codeCard.entries.map((entry, index) => (
                  <span key={entry.key}>
                    {"  "}
                    <span className="text-violet-300">{entry.key}</span>
                    <span className="text-foreground">: </span>
                    <CodeValue value={entry.value} />
                    {index < profile.codeCard.entries.length - 1 ? "," : ""}
                    {"\n"}
                  </span>
                ))}
                <span className="text-violet-300">
                  {profile.codeCard.closing}
                </span>
              </code>
            </pre>
            </div>
          </div>

          <div className="glass absolute -bottom-4 left-4 hidden rounded-full px-4 py-2 font-mono text-xs font-medium text-muted-foreground sm:block">
            {profile.badges[0]}
          </div>
          <div className="glass absolute -top-4 -right-2 hidden rounded-full px-4 py-2 font-mono text-xs font-medium text-muted-foreground sm:block">
            {profile.badges[1]}
          </div>
        </div>
      </div>
    </section>
  );
}
