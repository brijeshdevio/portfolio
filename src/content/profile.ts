export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "X" | "Contra";
  url: string;
};

type CodeEntry = {
  key: string;
  value: string | readonly string[] | boolean;
};

type StackIcon = "monitorSmartphone" | "server" | "database" | "container";

type Stat = {
  value: string;
  label: string;
};

type StackGroup = {
  title: string;
  icon: StackIcon;
  items: readonly string[];
};

export type TechName =
  | "Next.js"
  | "TypeScript"
  | "React"
  | "Node.js"
  | "NestJS"
  | "PostgreSQL"
  | "Prisma"
  | "Tailwind CSS"
  | "Redis"
  | "Docker";

export type TechStripItem = {
  name: TechName;
  brandColor: string;
};

type Profile = {
  name: string;
  role: string;
  tagline: string;
  status: string;
  availability: string;
  responseTime: string;
  education: string;
  email: string;
  logo: string;
  location: string;
  socials: readonly SocialLink[];
  resumeUrl: string;
  techStrip: readonly TechStripItem[];
  greeting: string;
  heroRoleLead: string;
  heroRoleHighlight: string;
  navLinks: readonly { label: string; href: string }[];
  viewWorkLabel: string;
  downloadResumeLabel: string;
  hireMeLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  navigationLabel: string;
  codeCard: {
    fileName: string;
    declaration: string;
    entries: readonly CodeEntry[];
    closing: string;
  };
  badges: readonly string[];
  techStripLabel: string;
  about: readonly [string, string];
  stats: readonly Stat[];
  stack: readonly StackGroup[];
};

export const profile = {
  name: "Brijesh Kumar",
  role: "Full-Stack Product Engineer",
  tagline:
    "I build management systems and web apps for businesses with Next.js and PostgreSQL. Bookings, billing, and staff roles in one place.",
  status: "Available for freelance projects",
  availability: "Open to freelance & full-time roles",
  responseTime: "Responds within 24 hours",
  education: "BCA, Chandigarh University (pursuing)",
  email: "brijeshio@duck.com",
  logo: "Brijesh",
  location: "Lucknow, India · Working remotely worldwide",
  socials: [
    { label: "GitHub", url: "#" },
    { label: "LinkedIn", url: "#" },
    { label: "X", url: "#" },
    {
      label: "Contra",
      url: "https://contra.com/brijesh_kumar_fl5p73xa/work",
    },
  ],
  resumeUrl: "/resume.pdf",
  techStrip: [
    { name: "Next.js", brandColor: "#FFFFFF" },
    { name: "TypeScript", brandColor: "#3178C6" },
    { name: "React", brandColor: "#61DAFB" },
    { name: "Node.js", brandColor: "#5FA04E" },
    { name: "NestJS", brandColor: "#E0234E" },
    { name: "PostgreSQL", brandColor: "#4169E1" },
    { name: "Prisma", brandColor: "#FFFFFF" },
    { name: "Tailwind CSS", brandColor: "#06B6D4" },
    { name: "Redis", brandColor: "#FF4438" },
    { name: "Docker", brandColor: "#2496ED" },
  ],
  greeting: "Hi, I'm",
  heroRoleLead: "Full-Stack",
  heroRoleHighlight: "Product Engineer",
  navLinks: [
    { label: "Work", href: "#work" },
    { label: "What I Build", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ],
  viewWorkLabel: "View My Work",
  downloadResumeLabel: "Download Resume",
  hireMeLabel: "Hire Me",
  menuOpenLabel: "Open navigation menu",
  menuCloseLabel: "Close navigation menu",
  navigationLabel: "Primary navigation",
  codeCard: {
    fileName: "developer.ts",
    declaration: "const developer = {",
    entries: [
      { key: "name", value: "Brijesh Kumar" },
      { key: "role", value: "Full-Stack Product Engineer" },
      { key: "stack", value: ["Next.js", "TypeScript", "PostgreSQL"] },
      { key: "focus", value: ["Modular Code", "RBAC", "Admin UIs"] },
      { key: "hireable", value: true },
    ],
    closing: "};",
  },
  badges: ["6+ Projects Shipped", "2+ Years Building"],
  techStripLabel: "TECH I WORK WITH",
  about: [
    "I'm Brijesh, a full-stack engineer from Lucknow, India. I build business software — hotel systems, dashboards, and auth setups. I split each app into separate modules like booking, billing, and staff roles so changes stay contained.",
    "I start on the backend first. I design the database tables, permission rules, and APIs before building the UI screens.",
  ],
  stats: [
    { value: "6+", label: "Projects Shipped" },
    { value: "2+", label: "Years Building" },
    { value: "10+", label: "APIs Built" },
    { value: "100%", label: "Remote Friendly" },
  ],
  stack: [
    {
      title: "Frontend",
      icon: "monitorSmartphone",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Motion",
        "Zustand",
        "React Query",
      ],
    },
    {
      title: "Backend",
      icon: "server",
      items: [
        "Node.js",
        "NestJS",
        "Express",
        "REST APIs",
        "Better Auth",
        "JWT",
        "OAuth2",
        "RBAC",
      ],
    },
    {
      title: "Database",
      icon: "database",
      items: ["PostgreSQL", "Prisma", "Redis", "MongoDB", "Supabase"],
    },
    {
      title: "DevOps & Tools",
      icon: "container",
      items: ["Docker", "GitHub Actions", "Vercel", "Nginx", "Linux", "Git"],
    },
  ],
} satisfies Profile;
