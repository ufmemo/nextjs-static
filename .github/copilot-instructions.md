# Copilot Instructions for AI Coding Agents

## Project Overview

- This is a [Next.js](https://nextjs.org) static site, bootstrapped with `create-next-app`.
- The site is a simple blog with 5 static pages, each representing a blog post.
- Blog post content is sourced from a SQLite database at build time using Next.js static site generation (SSG).
- Main application code is in the `app/` directory. Entry point: `app/page.tsx`.
- Blog index and post pages are in `app/blog/`.
- Global styles: `app/globals.css`.
- Static assets: `public/`.
- Project config: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`.

## Key Workflows

- **Development:**
  - Start with `npm run dev` (or `yarn dev`, `pnpm dev`, `bun dev`).
  - Seed the SQLite database with `npm run seed` (see scripts or README).
  - Editing files in `app/` auto-updates the browser.
- **Static Generation:**
  - Blog pages are generated at build time using `getStaticProps` and `getStaticPaths` (see `app/blog/`).
  - Content is read from SQLite using a Node.js package (e.g., `better-sqlite3`).
- **Deployment:**
  - Deploy to Vercel or any static hosting provider. Ensure the SQLite DB is present at build time.

## Patterns & Conventions

- **Pages:**
  - Each file in `app/` is a route. Blog index: `app/blog/page.tsx`. Blog posts: `app/blog/[slug]/page.tsx`.
  - Use React Server Components by default.
- **Data Fetching:**
  - Use `getStaticProps` and `getStaticPaths` to fetch blog data from SQLite at build time.
  - See `lib/db.ts` (or similar) for SQLite access helpers.
- **Styling:**
  - Use global CSS in `app/globals.css`. No CSS-in-JS or CSS Modules by default.
- **Assets:**
  - Reference static files from `public/` using `/filename.svg` paths in components.
- **Comments:**
  - Code is annotated to explain SSG, data fetching, and integration points for learning purposes.

## Integration Points

- **SQLite Database:**
  - Blog post content is stored in a SQLite file (e.g., `blog.db`).
  - Data is read at build time only; no runtime database access in production.
- **No API routes or backend logic** (pure SSG).
- **No external service integration by default.**

## Examples

- To add a new blog post: insert a row in the SQLite database and rebuild the site.
- To add a new static page: create `app/yourpage.tsx` and export a React component.
- To update the favicon: replace `app/favicon.ico`.
- To add a new SVG: place it in `public/` and reference it in your components.

## References

- See `README.md` for getting started, database seeding, and deployment links.
- For SSG and data fetching, see [Next.js SSG docs](https://nextjs.org/docs/app/building-your-application/rendering/static-and-dynamic-rendering).
- For SQLite usage in Node.js, see [`better-sqlite3`](https://github.com/WiseLibs/better-sqlite3) or [`sqlite3`](https://www.npmjs.com/package/sqlite3).

---

---

_Update this file if you add custom server logic, API routes, or project-specific conventions._

**Learning Note:**
This project demonstrates how to use Next.js static site generation (SSG) with a SQLite database as a content source. All blog pages are generated at build time, so no database is needed at runtime. See code comments for SSG and data flow explanations.
