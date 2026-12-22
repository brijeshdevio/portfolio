export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  features: readonly [string, string, string];
  stack: readonly string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
};

export const projects: readonly Project[] = [
  {
    slug: "nivara",
    title: "Nivara — Hotel Management System",
    category: "Business Management System",
    description:
      "Hotel software for day-to-day work. Staff handle room bookings, guests, billing, and staff access from one dashboard.",
    features: [
      "Admin can allow or deny any permission per role from the UI",
      "Staff can book rooms, check guests in, and create invoices",
      "Housekeepers can claim open tasks when admin allows it",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    image: "/projects/nivara.png",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    slug: "authify",
    title: "Authify",
    category: "Authentication System",
    description:
      "A full authentication system that handles the parts tutorials skip — token expiry, brute-force protection, and sessions you can revoke per device.",
    features: [
      "JWT access + refresh token rotation with HTTP-only cookies",
      "Email verification and password reset via BullMQ + Redis queues",
      "Multi-device session tracking, revoke any device anytime",
    ],
    stack: ["Node.js", "Express", "TypeScript", "PostgreSQL"],
    image: "/projects/authify.png",
    liveUrl: "https://authify.brijeshdev.in",
    githubUrl: "#",
    featured: true,
  },
  {
    slug: "saas-dashboard",
    title: "SaaS Dashboard",
    category: "SaaS Product",
    description:
      "Web dashboard that shows live data, simple charts, and reports. Each role sees only the views allowed for them.",
    features: [
      "Live numbers update over WebSockets without refreshing",
      "Screens change based on the signed-in user's role",
      "Users can export reports and invoices directly",
    ],
    stack: ["React", "NestJS", "Redis", "PostgreSQL"],
    image: "/projects/saas-dashboard.png",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
];
