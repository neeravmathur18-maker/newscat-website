# NEWS CAT Official Public Website

Static Next.js + TypeScript + Tailwind CSS website for **NEWS CAT** (*Hyperlocal updates in 60 words*), configured for Cloudflare Pages free-tier deployment (`output: "export"`).

## Local Development & Build

```bash
npm install
npm run build
```

Static export output is written to `out/`.

## Cloudflare Pages Deployment

- **Framework preset:** Next.js (Static HTML Export)
- **Root directory:** `newscat-website` (if deploying from a monorepo) or `/` (if pushed to its own repository)
- **Build command:** `npx next build`
- **Build output directory:** `out`
- **Node.js version:** 20 or 22 (`NODE_VERSION=20` if needed)
