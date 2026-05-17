# Project Overview: Preguntas de Entrevista para React

This project is a high-quality, comprehensive wiki/guide for React interview questions, designed for professional developers. It is built as a **Next.js 14** application (using the **App Router**) and follows a minimalist, documentation-style aesthetic.

The project follows a "Content-as-Code" approach where the primary source of truth is the `README.md` file. This file is parsed and converted into a set of JSON files during the build process to enable fast, dynamic rendering and search capabilities.

## Key Technologies
- **Framework:** Next.js 14 (App Router, Edge Runtime for dynamic posts)
- **Library:** React 18
- **Styling:** Tailwind CSS (Minimalist Zinc/Indigo theme)
- **Animations:** Framer Motion (Subtle transitions only)
- **Content Processing:** 
  - **Marked:** Markdown parsing.
  - **PrismJS:** Syntax highlighting (Professional documentation theme).
  - **@sindresorhus/slugify:** Generating URL-friendly IDs.
- **Search:** Fuse.js for client-side search functionality.
- **State Management:** Zustand (for Quiz logic)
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

## Project Structure & Architecture (FSD)

The project follows the **Feature-Sliced Design (FSD)** architectural pattern:

- **`README.md`**: The master source file containing all interview questions and answers.
- **`app/`**: Next.js App Router root. Contains the main pages and global layout/styles.
- **`src/app_views/`**: Page-level compositions (e.g., `CornellTemplate`).
- **`src/widgets/`**: Complex UI components (Header, Footer).
- **`src/features/`**: Interactive user-facing logic (Quiz, Theme Toggle).
- **`src/entities/`**: Domain-specific logic and models (Post types).
- **`src/shared/`**: Reusable infrastructure (Constants, Hooks, Model, UI primitives).
- **`scripts/markdownToJson.mjs`**: Content transformation pipeline.

## Development Conventions

- **Content Updates:** **Always update `README.md`** for any changes to questions or answers. JSON files in `public/content/` are automatically generated.
- **Minimalist UX:** Avoid adding unnecessary decorative elements. Focus on content clarity, readability, and performance.
- **Clean Architecture:** Adhere to FSD principles. Keep business logic outside of shared UI components.
- **TypeScript:** Ensure all new components and logic are strictly typed.
- **Responsive Design:** Every view must be fully optimized for mobile and desktop reading.
