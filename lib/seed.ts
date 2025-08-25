// Script to seed SQLite database with blog posts using Drizzle ORM
// Usage: node lib/seed.js

import { db } from "./drizzle";
import { sql } from "drizzle-orm";

// Drop and recreate the posts table
await db.run(sql`DROP TABLE IF EXISTS posts`);
await db.run(sql`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE,
    title TEXT,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Insert 10 example blog posts
const posts = [
  {
    slug: "hello-world",
    title: "Hello World",
    content: "Welcome to the first post on our static blog!",
  },
  {
    slug: "nextjs-ssg",
    title: "Understanding Next.js SSG",
    content: "Learn how Next.js static site generation works with SQLite.",
  },
  {
    slug: "sqlite-basics",
    title: "SQLite Basics",
    content: "A quick introduction to SQLite for web projects.",
  },
  {
    slug: "drizzle-orm-guide",
    title: "Getting Started with Drizzle ORM",
    content: "How to use Drizzle ORM for type-safe database access.",
  },
  {
    slug: "blog-architecture",
    title: "Blog Architecture Overview",
    content: "How this static blog is structured and built.",
  },
  {
    slug: "deploy-vercel",
    title: "Deploying to Vercel",
    content: "Step-by-step guide to deploying your static site to Vercel.",
  },
  {
    slug: "css-global-styles",
    title: "Global CSS in Next.js",
    content: "Managing global styles in your Next.js app.",
  },
  {
    slug: "static-assets",
    title: "Working with Static Assets",
    content: "How to use the public/ folder for images and SVGs.",
  },
  {
    slug: "ssg-vs-ssr",
    title: "SSG vs SSR",
    content: "Comparing static site generation and server-side rendering.",
  },
  {
    slug: "customizing-favicon",
    title: "Customizing Your Favicon",
    content: "How to update the favicon for your Next.js site.",
  },
];

for (const post of posts) {
  await db.run(sql`
    INSERT INTO posts (slug, title, content) VALUES (${post.slug}, ${post.title}, ${post.content})
  `);
}
