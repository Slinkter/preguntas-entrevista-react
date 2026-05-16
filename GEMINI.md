# Project Overview: Preguntas de Entrevista para React

This project is a comprehensive wiki/guide for React interview questions, designed to take developers from zero to expert. It is built as a **Next.js 14** application (using the **App Router**) and is written primarily in Spanish.

The project follows a "Content-as-Code" approach where the primary source of truth is the `README.md` file. This file is parsed and converted into a set of JSON files during the build process to enable fast, dynamic rendering and search capabilities.

## Key Technologies
- **Framework:** Next.js 14 (App Router, Edge Runtime for dynamic posts)
- **Library:** React 18
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Content Processing:** 
  - **Marked:** Markdown parsing.
  - **PrismJS:** Syntax highlighting (applied during the build phase).
  - **@sindresorhus/slugify:** Generating URL-friendly IDs.
- **Search:** Fuse.js for client-side search functionality.
- **Package Manager:** pnpm

## Building and Running

### Development
To start the development server:
```bash
pnpm dev
```

### Build for Production
The build process includes a custom script to sync the Markdown content to JSON:
```bash
pnpm build
```
This runs `node scripts/markdownToJson.mjs` followed by `next build`.

### Testing and Linting
```bash
pnpm lint           # Next.js and ESLint check
pnpm markdown:lint  # Markdown-specific linting (markdownlint)
```

## Project Structure & Architecture

- **`README.md`**: The master source file containing all interview questions and answers.
- **`scripts/markdownToJson.mjs`**: A build script that:
  - Parses `README.md` and splits it by level (Principiante, Intermedio, Avanzado, etc.).
  - Applies syntax highlighting to code blocks using PrismJS.
  - Generates individual JSON files for each question in `public/content/` (and duplicates in `public/` root for legacy support).
  - Generates `index.json` and `counter.json` for navigation and metadata.
- **`app/`**: Contains the Next.js App Router logic.
  - `page.tsx`: The landing page showcasing top questions and the full list.
  - `[post]/page.js`: Dynamic route that renders individual questions. Uses `runtime = 'edge'` for performance.
  - `components/`: Reusable React components (Card, Pill, ThemeToggle, etc.).
- **`utils/posts.js`**: Helper functions to load and navigate through the generated JSON content.
- **`context/` & `provider/`**: Implementation of a theme toggle (Dark/Light mode) using React Context.

## Development Conventions

- **Content Updates:** **Always update `README.md`** for any changes to questions or answers. Do not edit JSON files in `public/` directly as they are overwritten during the build process.
- **Coding Style:** Adheres to the `standard` JavaScript style guide.
- **Styling:** Use Tailwind CSS for all styling needs. Custom CSS is minimal (e.g., `globals.css`, `HighlightCode.css`).
- **Dynamic Routes:** Dynamic pages are pre-generated using `generateStaticParams` but also use the `edge` runtime for fast global delivery if not static.
- **Accessibility:** Uses `@headlessui/react` and `useId` for accessible UI components.
- **Images:** Static assets are stored in `public/`.
