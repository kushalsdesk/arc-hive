# kushalswork.space

Personal developer portfolio for **Kushal Mondal** — focused on backend & systems engineering, APIs, containerized Linux workflows, and selected builds.

## Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (`Instrument Sans`, `Instrument Serif`, `JetBrains Mono`)
- **Data**: Static JSON modules under `data/` (`profile.json`, `projects.json`, `journey.json`, `socials.json`)
- **PWA & SEO**: Web App Manifest (`app/manifest.ts`), Service Worker (`public/sw.js`), OpenGraph/Twitter metadata, `robots.txt`, `sitemap.xml`, and `Person` JSON-LD

## Local Development

```bash
bun install
bun run dev
```

## Checks

```bash
bun run typecheck
bun run build
```
