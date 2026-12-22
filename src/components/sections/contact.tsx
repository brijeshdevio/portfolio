import {
  Briefcase,
  Clock,
  Download,
  MapPin,
  Send,
} from "lucide-react";

import { CopyEmail } from "@/components/sections/copy-email";
import { socialMeta } from "@/components/social-icons";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const infoItems = [
  { icon: MapPin, text: profile.location },
  { icon: Briefcase, text: profile.availability },
  { icon: Clock, text: profile.responseTime },
] as const;

export function Contact() {
  return (
    <section
      id="contact"
      className="border-y border-white/5 bg-white/[0.015] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="glass relative overflow-hidden rounded-3xl px-6 py-16 text-center md:py-20">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="glow pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[32rem] max-w-full -translate-x-1/2 -translate-y-1/2"
          />

          <div className="relative mx-auto max-w-3xl">
            <p className="section-label">
              <span className="text-cyan-300">07</span> — GET IN TOUCH
            </p>
            <h2 className="mt-4 font-heading text-4xl leading-[1.1] font-bold tracking-tight md:text-6xl">
              Send Me <span className="text-gradient">a Message</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Have a project or a role in mind? Email me. I reply within 24
              hours.
            </p>

            <div className="mt-10 flex justify-center">
              <CopyEmail email={profile.email} />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href={`mailto:${profile.email}`}
                className={cn(
                  buttonVariants(),
                  "bg-gradient-primary min-h-11 w-full gap-2 rounded-full border-0 px-6 py-3 font-sans text-sm font-medium text-foreground transition duration-300 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:w-auto"
                )}
              >
                <Send aria-hidden="true" className="size-4" />
                Send Email
              </a>
              <a
                href={profile.resumeUrl}
                download
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "min-h-11 w-full gap-2 rounded-full border-white/15 bg-transparent px-6 py-3 font-sans text-sm font-medium transition duration-300 hover:border-violet-400/40 hover:bg-white/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:w-auto"
                )}
              >
                <Download aria-hidden="true" className="size-4" />
                {profile.downloadResumeLabel}
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              {infoItems.map(({ icon: Icon, text }) => (
                <span key={text} className="inline-flex items-center gap-2">
                  <Icon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-violet-300"
                  />
                  <span>{text}</span>
                </span>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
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
                      className="glass inline-flex size-11 items-center justify-center rounded-full p-3 transition duration-300 hover:border-violet-400/40 hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
