import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";

import { profile } from "@/content/profile";
import { SITE_URL } from "@/content/site";

import "./globals.css";

const siteTitle = "Brijesh Kumar — Full-Stack Product Engineer";
const siteDescription =
  "Full-Stack Product Engineer from Lucknow building management systems, dashboards, and auth setups with Next.js, TypeScript, and PostgreSQL.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B14",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: siteTitle,
    template: "%s | Brijesh Kumar",
  },
  description: siteDescription,
  keywords: [
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "NestJS",
    "Brijesh Kumar",
  ],
  authors: [{ name: "Brijesh Kumar" }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: SITE_URL,
    siteName: "Brijesh Kumar",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sameAs = [
  ...profile.socials
    .filter((social) => social.url !== "#")
    .map((social) => social.url),
  SITE_URL,
];

const personSchema = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  url: SITE_URL,
  jobTitle: "Full-Stack Product Engineer",
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lucknow",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "NestJS",
    "RBAC",
  ],
  ...(sameAs.length > 0 ? { sameAs } : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: profile.name,
      description: siteDescription,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: siteTitle,
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} overflow-x-clip font-sans antialiased`}
      >
        <a
          href="#main"
          className="glass sr-only rounded-full px-4 py-2 text-sm text-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:outline-none focus:ring-2 focus:ring-violet-400"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
