import {
  Container,
  Database,
  MonitorSmartphone,
  Server,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const stackIcons: Record<(typeof profile.stack)[number]["icon"], LucideIcon> = {
  monitorSmartphone: MonitorSmartphone,
  server: Server,
  database: Database,
  container: Container,
};

export function Stack() {
  return (
    <section
      id="stack"
      className="border-y border-white/5 bg-white/[0.015] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <header className="text-center">
          <p className="section-label">
            <span className="text-cyan-300">04</span> — MY STACK
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Tools I Use <span className="text-gradient">Daily</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Tools I use across my projects.
          </p>
        </header>

        <div className="mt-12">
          {profile.stack.map((group, groupIndex) => {
            const Icon = stackIcons[group.icon];

            return (
              <div
                key={group.title}
                className={cn(
                  "grid gap-4 border-b border-white/5 py-8 md:grid-cols-[220px_1fr] md:items-center md:gap-8",
                  groupIndex === 0 && "border-t border-white/5"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    aria-hidden="true"
                    className="size-5 shrink-0 text-violet-300"
                  />
                  <h3 className="mt-0 font-heading text-lg leading-[1.1] font-bold tracking-tight">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, index) => {
                    const isCore = index < 3;

                    return (
                      <Badge
                        key={item}
                        variant="outline"
                        className={cn(
                          "cursor-default bg-white/5 px-3 py-2 font-mono text-sm font-normal transition duration-300 hover:border-violet-400/40 hover:text-foreground",
                          isCore
                            ? "border-violet-400/30 text-violet-200"
                            : "border-white/10 text-muted-foreground"
                        )}
                      >
                        {item}
                      </Badge>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
