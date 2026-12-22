"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const navIds = new Set(profile.navLinks.map((link) => link.href.slice(1)));
    const sectionIds = Array.from(new Set([...navIds, "process", "proof"]));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const nextId = visible[0]?.target.id;
        if (!nextId) return;
        setActiveId(navIds.has(nextId) ? nextId : null);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (mediaQuery.matches) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    mediaQuery.addEventListener("change", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener("change", onResize);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav
          aria-label={profile.navigationLabel}
          className="glass mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full bg-background/85! px-6 shadow-lg"
        >
          <Link
            href="#top"
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full font-heading text-xl leading-[1.1] font-bold tracking-tight",
              focusRing
            )}
            onClick={() => setIsMenuOpen(false)}
          >
            {profile.logo}
            <span className="text-violet-400">.</span>
          </Link>

          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {profile.navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-full px-1 py-0.5 font-sans text-sm transition duration-300 hover:text-foreground",
                    isActive ? "text-foreground" : "text-muted-foreground",
                    focusRing
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={profile.resumeUrl}
              download
              className={cn(
                "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-white/15 px-4 py-1.5 font-sans text-sm font-medium transition duration-300 hover:border-violet-400/40 hover:text-foreground",
                focusRing
              )}
            >
              {profile.downloadResumeLabel}
            </a>
            <a
              href={`mailto:${profile.email}`}
              className={cn(
                "bg-gradient-primary inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-4 py-1.5 font-sans text-sm font-medium text-foreground transition duration-300 hover:opacity-90",
                focusRing
              )}
            >
              {profile.hireMeLabel}
            </a>
          </div>

          <button
            type="button"
            className={cn(
              "relative z-10 inline-flex size-11 touch-manipulation items-center justify-center rounded-full transition duration-300 hover:bg-white/5 lg:hidden",
              focusRing
            )}
            aria-label={
              isMenuOpen ? profile.menuCloseLabel : profile.menuOpenLabel
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </nav>
      </header>

      {isMenuOpen && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
          <nav
            id="mobile-navigation"
            aria-label={profile.navigationLabel}
            className="glass fixed inset-x-0 top-[4.5rem] z-50 mx-4 mt-2 flex max-h-[calc(100dvh-6rem)] flex-col gap-2 overflow-y-auto rounded-3xl bg-background/95! p-4 shadow-xl lg:hidden"
          >
            {profile.navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center rounded-xl px-4 py-3 font-sans text-base transition duration-300 hover:bg-white/5 hover:text-foreground active:bg-white/10",
                    isActive ? "text-foreground" : "text-muted-foreground",
                    focusRing
                  )}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="mt-2 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row">
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-white/15 px-6 py-3 text-center font-sans text-sm font-medium transition duration-300 hover:border-violet-400/40",
                  focusRing
                )}
              >
                {profile.downloadResumeLabel}
              </a>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "bg-gradient-primary inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-6 py-3 text-center font-sans text-sm font-medium transition duration-300 hover:opacity-90",
                  focusRing
                )}
              >
                {profile.hireMeLabel}
              </a>
            </div>
          </nav>
        </>
      )}
    </>
  );
}
