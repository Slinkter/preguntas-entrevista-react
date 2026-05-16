# Agent Guidance

## Quick Start
```bash
pnpm dev          # Start dev server
pnpm build        # Build (runs markdownToJson.mjs + next build)
pnpm lint         # Next.js + ESLint check
pnpm markdown:lint # Markdown linting
```

## Content Workflow
- **Source of truth**: `README.md` (not JSON files in `public/content/`)
- **Build process**: `scripts/markdownToJson.mjs` parses README.md, applies PrismJS syntax highlighting, generates JSON in `public/content/`
- **Never edit JSON files directly** - they're overwritten on build

## Architecture
- Next.js 14 (App Router, Edge Runtime for dynamic posts `[post]/page.js`)
- Content stored in `public/content/*.json` (generated from README.md)
- Search: Fuse.js (client-side)
- Styling: Tailwind CSS

## Contributing
- One question per PR (see CONTRIBUTING.md)
- Add questions to README.md with proper level (Principiante/Intermedio/Experto)