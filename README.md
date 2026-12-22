# Brijesh Kumar — Portfolio

Personal portfolio for Brijesh Kumar, a Full-Stack Product Engineer based in Lucknow, India. The site presents selected projects, services, technical stack, work process, and contact information in a responsive, dark glass-style interface.

**Live site:** [brijeshdev.in](https://brijeshdev.in)

## Highlights

- Responsive single-page portfolio with section-based navigation
- Selected project cards with live demo and source links
- Backend-first process and engineering philosophy
- Technology stack and service overview
- Copy-to-clipboard email interaction
- Dark theme with Tailwind CSS, glass surfaces, gradients, and motion
- SEO metadata, Open Graph and Twitter cards, sitemap, robots rules, and JSON-LD
- Security response headers through Next.js configuration

## Selected Projects

| Project | Category | Stack |
| --- | --- | --- |
| [Nivara](https://brijeshdev.in) | Hotel management system | Next.js, TypeScript, PostgreSQL, Prisma |
| [Authify](https://authify.brijeshdev.in) | Authentication system | Node.js, Express, TypeScript, PostgreSQL |
| SaaS Dashboard | SaaS product dashboard | React, NestJS, Redis, PostgreSQL |

## Tech Stack

- **Framework:** Next.js 16, React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4, shadcn/ui, tw-animate-css
- **UI:** Base UI, Lucide React, React Icons
- **Animation:** Motion
- **Fonts:** Sora, Inter, and JetBrains Mono
- **Tooling:** pnpm, ESLint, Prettier
- **Deployment:** Vercel-compatible Next.js deployment

## Getting Started

### Prerequisites

- Node.js 20 or newer
- pnpm

### Installation

From the repository root:

```bash
cd src
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

Run these commands from the `src` directory:

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run the TypeScript compiler without emitting files |
| `pnpm format` | Format TypeScript and TSX files |

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx           # Root layout and global metadata
│   ├── page.tsx             # Portfolio page composition
│   ├── globals.css          # Tailwind theme and global styles
│   └── ...                  # SEO, icons, errors, and route metadata
├── components/
│   ├── sections/            # Hero, work, about, stack, contact, and footer
│   └── ui/                  # Shared UI primitives
├── content/
│   ├── profile.ts           # Name, bio, links, stats, and stack
│   ├── projects.ts          # Selected project data
│   └── site.ts              # Canonical site URL
├── lib/
│   └── utils.ts             # Shared utilities
└── public/                  # Static assets
```

## Customization

- Update personal information, navigation labels, contact details, stats, and stack in `content/profile.ts`.
- Add or edit projects in `content/projects.ts`.
- Change the canonical website URL in `content/site.ts`.
- Adjust page metadata and JSON-LD in `app/layout.tsx`.
- Change theme colors and reusable visual utilities in `app/globals.css`.

## SEO and Metadata

The site includes:

- Canonical URL
- Open Graph and Twitter metadata
- Person, website, and profile JSON-LD
- `robots.txt` and `sitemap.xml`
- Web app manifest
- Apple icon, favicon, and social preview images

## Contact

- **Email:** [brijeshio@duck.com](mailto:brijeshio@duck.com)
- **Website:** [brijeshdev.in](https://brijeshdev.in)

## License

This is a personal portfolio project. Review the repository's license terms before reusing the design or source code.
