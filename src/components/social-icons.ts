import {
  Briefcase,
  BriefcaseBusiness,
  CodeXml,
  X,
  type LucideIcon,
} from "lucide-react";

import type { SocialLink } from "@/content/profile";

export const socialMeta: Record<
  SocialLink["label"],
  { icon: LucideIcon; ariaLabel: string }
> = {
  GitHub: { icon: CodeXml, ariaLabel: "GitHub" },
  LinkedIn: { icon: BriefcaseBusiness, ariaLabel: "LinkedIn" },
  X: { icon: X, ariaLabel: "X" },
  Contra: { icon: Briefcase, ariaLabel: "Contra profile" },
};
