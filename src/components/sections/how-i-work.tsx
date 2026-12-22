import {
  Blocks,
  Compass,
  DatabaseZap,
  Rocket,
  type LucideIcon,
} from "lucide-react";

type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Understand the Flow",
    description:
      "I write out a flow diagram on paper first. Who books, who approves, and who gets paid.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Design the Data",
    description:
      "Next I design the database schema and permission table. Every role rule is fixed before I code.",
    icon: DatabaseZap,
  },
  {
    number: "03",
    title: "Build Module by Module",
    description:
      "I code one module at a time — booking, billing, housekeeping — so a new change won't break old code.",
    icon: Blocks,
  },
  {
    number: "04",
    title: "Ship & Test",
    description:
      "I deploy it and run a test booking, check-in, and invoice. Then I fix anything that breaks.",
    icon: Rocket,
  },
];

export function HowIWork() {
  return (
    <section id="process" className="relative overflow-x-clip py-20 md:py-24">
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[32rem] max-w-full -translate-x-1/2 -translate-y-1/2"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <header>
          <p className="section-label">
            <span className="text-cyan-300">05</span> — HOW I WORK
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl">
            From Idea to <span className="text-gradient">Production</span>
          </h2>
        </header>

        <div className="relative mt-12">
          {/* Vertical line on mobile/tablet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-indigo-500/40 via-violet-500/40 to-cyan-400/40 lg:hidden"
          />
          {/* Horizontal line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-indigo-500/40 via-violet-500/40 to-cyan-400/40 lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.number}
                  className="flex min-w-0 items-start gap-6 lg:flex-col lg:gap-0"
                >
                  <div className="glass relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-background! font-mono text-sm text-cyan-300">
                    {step.number}
                  </div>

                  <div className="min-w-0 lg:mt-6">
                    <Icon
                      aria-hidden="true"
                      className="size-6 text-violet-300"
                    />
                    <h3 className="mt-3 font-heading text-xl leading-[1.1] font-bold tracking-tight md:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
