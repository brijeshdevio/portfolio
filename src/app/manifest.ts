import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brijesh Kumar",
    short_name: "Brijesh",
    description:
      "Full-Stack Product Engineer from Lucknow building management systems, dashboards, and auth setups with Next.js, TypeScript, and PostgreSQL.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0B14",
    theme_color: "#0B0B14",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
