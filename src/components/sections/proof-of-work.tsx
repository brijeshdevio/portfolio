import {
  Briefcase,
  Check,
  Code2,
  Hammer,
  MessageSquare,
  Quote,
  Star,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { profile } from "@/content/profile";

const testimonial = {
  quote:
    "He helped me with both my React and TypeScript project last semester. What I appreciate most is he doesn't do it for you — he guides you to figure it out yourself. I used to panic before deadlines, now I feel way more confident tackling new tech.",
  rating: 5,
  initials: "A",
  name: "Ajay",
  role: "BCA Student · Colleague",
  badge: "Mentoring",
} as const;

const buildingStack = ["Next.js", "PostgreSQL", "Prisma"] as const;

const communicationItems = [
  "Daily update, even if it's 'stuck on X'",
  "I show working screens, not just screenshots",
  "If something will take longer, I say it early",
] as const;

const codeItems = [
  "Modules split by feature, not by file type",
  "Permissions checked on frontend and backend",
  "Names that say what the thing does",
] as const;

export function ProofOfWork() {
  return (
    <section id="proof" className="relative overflow-x-clip py-20 md:py-24">
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute top-1/2 -right-32 -z-10 size-[28rem] max-w-full -translate-y-1/2"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <header>
          <p className="section-label">
            <span className="text-cyan-300">06</span> — PROOF OF WORK
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Don&apos;t Take My Word,{" "}
            <span className="text-gradient">See the Work</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            One testimonial, what I&apos;m building right now, and how I
            actually work with people. No inflated claims.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-6">
          {/* Card 1: Testimonial */}
          <figure className="glass glass-hover order-1 flex h-full min-w-0 flex-col rounded-3xl p-8 md:order-1 md:col-span-4">
            <div className="flex items-center gap-3">
              <div className="glass rounded-full p-2.5">
                <Quote aria-hidden="true" className="size-4 text-violet-300" />
              </div>
              <div
                aria-label={`${testimonial.rating} out of 5 stars`}
                className="ml-auto flex items-center gap-1"
              >
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className="size-4 fill-amber-300 text-amber-300"
                  />
                ))}
              </div>
            </div>

            <blockquote className="mt-6 text-lg leading-relaxed">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <figcaption className="mt-auto flex flex-wrap items-center gap-4 pt-8">
              <div
                aria-hidden="true"
                className="bg-gradient-primary flex size-12 shrink-0 items-center justify-center rounded-full font-heading font-bold text-white"
              >
                {testimonial.initials}
              </div>
              <div>
                <p className="font-heading font-bold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
              <Badge
                variant="outline"
                className="ml-auto border-white/10 bg-white/5 font-mono text-xs"
              >
                {testimonial.badge}
              </Badge>
            </figcaption>
          </figure>

          {/* Card 2: Currently Building */}
          <article className="glass glass-hover order-2 flex h-full min-w-0 flex-col rounded-3xl p-8 md:order-2 md:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div className="glass rounded-xl p-2.5">
                <Hammer aria-hidden="true" className="size-5 text-violet-300" />
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-2 animate-pulse rounded-full bg-emerald-400"
                />
                In progress
              </span>
            </div>

            <h3 className="mt-6 font-heading text-xl leading-[1.1] font-bold tracking-tight">
              Currently Building
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Nivara, a hotel management system. Right now I&apos;m on role
              permissions — admin can switch off any permission for any staff
              role from the UI.
            </p>

            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {buildingStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="border-white/10 bg-white/5 font-mono text-xs"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </article>

          {/* Card 3: How I Communicate */}
          <article className="glass glass-hover order-4 flex h-full min-w-0 flex-col rounded-3xl p-8 md:order-3 md:col-span-2">
            <div className="glass w-fit rounded-xl p-2.5">
              <MessageSquare
                aria-hidden="true"
                className="size-5 text-violet-300"
              />
            </div>

            <h3 className="mt-6 font-heading text-lg leading-[1.1] font-bold tracking-tight">
              How I Communicate
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {communicationItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-violet-300"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Card 4: Code You Can Read */}
          <article className="glass glass-hover order-5 flex h-full min-w-0 flex-col rounded-3xl p-8 md:order-4 md:col-span-2">
            <div className="glass w-fit rounded-xl p-2.5">
              <Code2 aria-hidden="true" className="size-5 text-violet-300" />
            </div>

            <h3 className="mt-6 font-heading text-lg leading-[1.1] font-bold tracking-tight">
              Code You Can Read
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {codeItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-violet-300"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Card 5: Open to Work */}
          <article className="bg-gradient-primary order-3 flex h-full min-w-0 flex-col rounded-3xl p-8 text-white md:order-5 md:col-span-2">
            <div className="w-fit rounded-xl bg-white/20 p-2.5">
              <Briefcase aria-hidden="true" className="size-5 text-white" />
            </div>

            <h3 className="mt-6 font-heading text-lg leading-[1.1] font-bold tracking-tight">
              Open to Work
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Freelance projects and full-time roles. Remote, based in Lucknow,
              India.
            </p>

            <div className="mt-auto pt-6">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition duration-300 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                Email Me
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
