# Next.js Static Blog Example (with SQLite SSG)

This project demonstrates how to use Next.js static site generation (SSG) with a SQLite database as a content source. All blog pages are generated at build time, so no database is needed at runtime.

## Features

- 5 blog posts, content stored in SQLite (`blog.db`)
- Blog index and post pages are statically generated at build time
- No API routes or runtime database access

## Getting Started

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Seed the SQLite database:**

   ```bash
   npm run seed
   # or manually: node lib/seed.js
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   # or yarn dev / pnpm dev / bun dev
   ```

4. Open [http://localhost:3000/blog](http://localhost:3000/blog) to view the blog index.

## Project Structure

- Blog index: `app/blog/page.tsx`
- Blog post pages: `app/blog/[slug]/page.tsx`
- SQLite access: `lib/db.ts`
- Seed script: `lib/seed.js`
- Styles: `app/globals.css`

## How It Works

- At build time, Next.js reads blog post data from SQLite and generates static HTML for all blog pages.
- No database or server is needed at runtime—everything is pre-rendered.
- To add a new post, insert a row in `blog.db` and rebuild the site.

## Learning Notes

- See code comments in `app/blog/` and `lib/db.ts` for SSG and data flow explanations.
- This project is ideal for React devs learning Next.js SSG and data integration.

## Drizzle Gateway (Docker)

To manage your SQLite database visually, you can run Drizzle Gateway locally using Docker:

1. **Start Drizzle Gateway:**

```bash
docker-compose up -d
```

2. **Access the UI:**

Open [http://localhost:4983](http://localhost:4983) in your browser.

3. **Default Credentials:**

- The master password is set in `docker-compose.yml` as `MASTERPASS`. Change it for security!

4. **Persistent Data:**

- The Gateway stores its config in a Docker volume (`drizzle-gateway`).

---

## Deploy on Vercel

To deploy, ensure `blog.db` is present at build time. See [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying).
