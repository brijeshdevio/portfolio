import { Check, CodeXml, ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ProjectImage } from "@/components/sections/project-image";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

export function SelectedWork() {
  return (
    <section id="work" className="relative overflow-x-clip py-20 md:py-24">
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute top-1/3 -right-32 -z-10 size-[28rem] max-w-full"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <header>
          <p className="section-label">
            <span className="text-cyan-300">01</span> — SELECTED WORK
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Things I&apos;ve <span className="text-gradient">Built</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Software I built from database tables and APIs to the UI screens.
          </p>
        </header>

        <div className="mt-16 flex flex-col gap-16 md:gap-24">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;
            const hasLiveUrl = project.liveUrl !== "#";
            const hasGithubUrl = project.githubUrl !== "#";
            const hasLinks = hasLiveUrl || hasGithubUrl;
            const displayIndex = String(index + 1).padStart(2, "0");

            return (
              <article
                key={project.slug}
                className={cn(
                  "grid items-center gap-8 lg:gap-12",
                  isReversed
                    ? "md:grid-cols-[1fr_1.22fr]"
                    : "md:grid-cols-[1.22fr_1fr]"
                )}
              >
                <div
                  className={cn(
                    "group relative aspect-[16/10] w-full min-w-0 overflow-hidden rounded-3xl border border-white/10 transition duration-300 hover:border-violet-400/40",
                    isReversed && "md:order-2"
                  )}
                >
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      title={project.title}
                    />
                  </div>
                  <span className="glass absolute top-4 left-4 z-10 rounded-full px-3 py-1 font-mono text-xs">
                    {project.category}
                  </span>
                </div>

                <div
                  className={cn(
                    "relative flex min-w-0 flex-col",
                    isReversed && "md:order-1"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 left-0 -z-10 font-heading text-6xl font-bold text-white/[0.04] select-none md:text-8xl"
                  >
                    {displayIndex}
                  </span>

                  <h3 className="mt-0 font-heading text-xl leading-[1.1] font-bold tracking-tight md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                    {project.description}
                  </p>

                  <ul className="mt-6 space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-violet-300"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="border-white/10 bg-white/5 font-mono text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {hasLinks && (
                    <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                      {hasLiveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ size: "sm" }),
                            "bg-gradient-primary min-h-11 gap-2 rounded-full border-0 px-6 py-3 font-sans text-sm font-medium text-foreground transition duration-300 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                          )}
                        >
                          Live Demo
                          <ExternalLink aria-hidden="true" className="size-4" />
                        </a>
                      )}
                      {hasGithubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "min-h-11 gap-2 rounded-full border-white/15 bg-transparent px-6 py-3 font-sans text-sm font-medium transition duration-300 hover:border-violet-400/40 hover:bg-white/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                          )}
                        >
                          <CodeXml aria-hidden="true" className="size-4" />
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
