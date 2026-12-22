"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { profile, type TechName, type TechStripItem } from "@/content/profile";

const techIcons: Record<TechName, IconType> = {
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  React: SiReact,
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  "Tailwind CSS": SiTailwindcss,
  Redis: SiRedis,
  Docker: SiDocker,
};

function TechPill({
  tech,
  reduce,
}: {
  tech: TechStripItem;
  reduce: boolean | null;
}) {
  const Icon = techIcons[tech.name];

  return (
    <motion.li
      whileHover={reduce ? undefined : { scale: 1.06, y: -2 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ "--brand": tech.brandColor } as CSSProperties}
      className="glass flex shrink-0 items-center gap-3 rounded-full px-5 py-2.5 transition-[border-color,box-shadow] duration-300 hover:border-(--brand)/50 hover:shadow-[0_0_24px_-8px_var(--brand)]"
    >
      <Icon
        aria-hidden="true"
        size={20}
        style={{ color: tech.brandColor }}
        className="shrink-0"
      />
      <span className="font-sans text-sm leading-none font-medium whitespace-nowrap text-foreground/90">
        {tech.name}
      </span>
    </motion.li>
  );
}

export function TechStrip() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef);
  const trackRef = useRef<HTMLDivElement>(null);
  const halfWidthRef = useRef(0);
  const x = useMotionValue(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce) {
      x.set(0);
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      // Both lists include trailing pr-5 so scrollWidth / 2 matches the exact
      // distance from item 0 of copy 1 to item 0 of copy 2.
      halfWidthRef.current = track.scrollWidth / 2;
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce, x]);

  useAnimationFrame((_, delta) => {
    if (reduce || paused || !isInView) return;
    const half = halfWidthRef.current;
    if (half <= 0) return;

    // Clamp frame delta so returning from a background tab never jumps.
    const safeDelta = Math.min(delta, 50);
    let next = x.get() - safeDelta * 0.05;
    if (next <= -half) {
      next += half;
    }
    x.set(next);
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Technologies I work with"
      className="min-h-40 overflow-hidden border-y border-white/5 bg-white/[0.015] py-10 md:py-12"
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label mb-8 text-center">
          {profile.techStripLabel}
        </p>

        {reduce ? (
          <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3 px-5 sm:px-6 lg:px-8">
            {profile.techStrip.map((tech) => (
              <TechPill key={tech.name} tech={tech} reduce={reduce} />
            ))}
          </ul>
        ) : (
          <div
            className="group relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            onTouchCancel={() => setPaused(false)}
          >
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max will-change-transform"
            >
              <ul className="flex shrink-0 items-center gap-5 pr-5">
                {profile.techStrip.map((tech) => (
                  <TechPill key={tech.name} tech={tech} reduce={reduce} />
                ))}
              </ul>
              <ul
                aria-hidden="true"
                className="flex shrink-0 items-center gap-5 pr-5"
              >
                {profile.techStrip.map((tech) => (
                  <TechPill key={tech.name} tech={tech} reduce={reduce} />
                ))}
              </ul>
            </motion.div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
