import { MapPin, Quote } from "lucide-react";

import { ProfileImage } from "@/components/sections/profile-image";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const statBorderClasses = [
  "border-r border-b border-white/5 md:border-b-0",
  "border-b border-white/5 md:border-r md:border-b-0",
  "border-r border-white/5",
  "",
] as const;

export function About() {
  return (
    <section id="about" className="relative overflow-x-clip py-20 md:py-24">
      <div
        aria-hidden="true"
        className="glow-cyan pointer-events-none absolute top-1/2 -left-32 -z-10 size-[28rem] max-w-full -translate-y-1/2"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <header>
          <p className="section-label">
            <span className="text-cyan-300">03</span> — ABOUT ME
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl">
            The Person Behind <span className="text-gradient">the Code</span>
          </h2>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-5 lg:items-start lg:gap-12">
          <div className="min-w-0 lg:col-span-2">
            <div className="glass glass-hover mx-auto w-full max-w-sm rotate-[-2deg] rounded-3xl p-3 transition duration-500 hover:rotate-0 lg:mx-0 lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10">
                <ProfileImage
                  src="/profile.jpg"
                  alt={profile.name}
                  initials="BK"
                />
              </div>

              <div className="space-y-2 px-2 pt-4 pb-2">
                <p className="font-heading text-xl leading-[1.1] font-bold tracking-tight">
                  {profile.name}
                </p>
                <p className="text-sm text-muted-foreground">{profile.role}</p>
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin aria-hidden="true" className="size-4 shrink-0" />
                  <span>{profile.location}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{profile.education}</p>
            </div>

            <div className="glass mt-12 grid grid-cols-2 overflow-hidden rounded-3xl md:grid-cols-4">
              {profile.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn(
                    "p-6 text-center",
                    statBorderClasses[index] ?? ""
                  )}
                >
                  <p className="font-heading text-3xl leading-[1.1] font-bold">
                    <span className="text-gradient">{stat.value}</span>
                  </p>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <blockquote className="mt-8 flex max-w-2xl items-start gap-3 border-l-2 border-violet-400 pl-4 text-base leading-relaxed text-foreground/90 italic md:text-lg">
              <Quote
                aria-hidden="true"
                className="mt-1 size-5 shrink-0 text-violet-300"
              />
              <p>
                I keep modules separate, handle errors on the API, and test each
                user flow before I push.
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
