import {
  Building2,
  Check,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  items: readonly string[];
};

const services: readonly Service[] = [
  {
    icon: Building2,
    title: "Business Management Systems",
    description:
      "Hotel, inventory, and billing apps that replace spreadsheets and registers. Booking, check-in, invoices, and staff roles sit in one dashboard.",
    items: [
      "Admin + staff dashboards",
      "Role-based access",
      "Invoices & reports",
    ],
  },
  {
    icon: Rocket,
    title: "SaaS Products",
    description:
      "Multi-user web apps with login, billing structure, and clear tables. Built so adding a plan or feature won't break existing ones.",
    items: [
      "Login & user screens",
      "Plan & billing structure",
      "Clear dashboard UI",
    ],
  },
  {
    icon: ShieldCheck,
    title: "APIs & Access Control",
    description:
      "Backend APIs and a permission screen where admins allow or deny access per role. Even manager access can be turned off.",
    items: [
      "REST APIs with NestJS/Node",
      "JWT & OAuth login checks",
      "Role permission tables",
    ],
  },
];

export function WhatIBuild() {
  return (
    <section
      id="services"
      className="relative overflow-x-clip border-y border-white/5 bg-white/[0.015] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <header className="text-center">
          <p className="section-label">
            <span className="text-cyan-300">02</span> — WHAT I BUILD
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-5xl">
            How I Can <span className="text-gradient">Help You</span>
          </h2>
        </header>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isFeatured = index === 1;

            return (
              <article
                key={service.title}
                className={cn(
                  "glass glass-hover relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-violet-400/40 md:p-8",
                  isFeatured &&
                    "border-violet-400/30 lg:-translate-y-4 lg:hover:-translate-y-6"
                )}
              >
                <div
                  aria-hidden="true"
                  className="bg-gradient-primary pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
                />

                <div className="glass w-fit rounded-2xl p-3.5">
                  <Icon aria-hidden="true" className="size-6 text-violet-300" />
                </div>

                <h3 className="mt-6 font-heading text-xl leading-[1.1] font-bold tracking-tight md:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2 sm:mt-auto sm:pt-6">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-violet-300"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
