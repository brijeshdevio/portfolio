import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { socialMeta } from "@/components/social-icons";
import { profile } from "@/content/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-white/5">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 text-center md:grid-cols-3 md:items-start md:text-left">
            <div>
              <Link
                href="#top"
                className="rounded-md font-heading text-xl leading-[1.1] font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                {profile.logo}
                <span className="text-violet-400">.</span>
              </Link>
              <p className="mt-2 text-xs text-muted-foreground">
                {profile.role}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            >
              {profile.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md font-sans text-xs text-muted-foreground transition duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-center gap-3 md:justify-end">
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
                      className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition duration-300 hover:border-violet-400/40 hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  );
                })}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-2 border-t border-white/5 pt-6 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
            <p>
              &copy; {currentYear} {profile.name}. All rights reserved.
            </p>
            <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
          </div>
        </div>
      </footer>

      <a
        href="#top"
        aria-label="Back to top"
        className="glass fixed right-6 bottom-6 z-40 inline-flex size-11 items-center justify-center rounded-full p-3 transition duration-300 hover:border-violet-400/40 hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      >
        <ArrowUp aria-hidden="true" className="size-4" />
      </a>
    </>
  );
}
