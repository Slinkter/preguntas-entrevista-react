# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A professional Next.js 14 application (App Router) that serves as an interview questions guide for React developers. Built with a minimalist aesthetic, it uses a "Content-as-Code" approach where `README.md` is the single source of truth.

## Common Commands

```bash
pnpm dev          # Start development server
pnpm build        # Build for production (runs markdownToJson.mjs + next build)
pnpm start        # Start production server
pnpm lint          # Next.js + ESLint check
pnpm markdown:lint # Markdown linting
```

## Architecture

### Content Pipeline
- **Source of truth**: `README.md` contains all questions with answers.
- **Build script**: `scripts/markdownToJson.mjs` parses README.md, applies professional PrismJS syntax highlighting, and generates JSON files to `public/content/`.
- **Generated Data**: `index.json` (listing), `counter.json` (stats), and individual question JSONs.

### Project Structure (Feature-Sliced Design)
```
/
├── app/                    # Next.js App Router root
│   ├── layout.js          # Global layout and fonts
│   ├── page.tsx           # Minimalist Landing page
│   └── [post]/            # Dynamic question routes
├── src/
│   ├── app_views/         # Page-level view compositions
│   │   └── post/ui/       # CornellTemplate (Single-column layout)
│   ├── features/          # User-facing features
│   │   ├── quiz/          # Interactive self-evaluation
│   │   └── theme/         # Professional dark/light mode
│   ├── entities/          # Domain entities and types
│   ├── widgets/           # Global UI components
│   │   ├── header/        # Minimalist search-centric header
│   │   └── footer/        # Clean technical footer
│   └── shared/            # Shared infrastructure
│       ├── lib/posts.js   # Content fetching logic
│       ├── model/         # Global state/context
│       └── ui/            # UI primitives and transitions
└── scripts/               # Build-time transformation scripts
```

### Tech Stack
- Next.js 14 (App Router, Edge Runtime for posts)
- React 18
- Tailwind CSS (Zinc-based minimalist theme)
- Zustand (Quiz state)
- Fuse.js (Search API)
- PrismJS (Build-time syntax highlighting)

## Development Workflow

### Adding/Updating Content
1. **Always edit `README.md`** first.
2. Run `pnpm build` or `pnpm dev` to update the generated JSON files in `public/content/`.
3. Verify the layout and readability in the local environment.

### Design Principles
- **No Clutter**: Avoid heavy animations, emojis as icons, or purely decorative elements.
- **High Legibility**: Maintain perfect contrast and generous line height for technical reading.
- **Responsive First**: Every change must be tested on small mobile screens.
- **FSD Compliance**: Follow Feature-Sliced Design when adding new components or logic.

## Contributing Guidelines

- One question/update per commit/PR.
- Use technical, precise Spanish.
- Ensure all code examples follow the "One Dark" PrismJS theme constraints.