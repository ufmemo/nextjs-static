// Script to seed SQLite database with 5 blog posts
// Usage: node lib/seed.js

import Database from "better-sqlite3";
const db = new Database("blog.db");

//if table exists drop it and recreate
db.exec(`DROP TABLE IF EXISTS posts`);

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE,
    title TEXT,
    content TEXT,
    date TEXT
  );
`);

const posts = [
  {
    slug: "hello-world",
    title: "Hello World",
    content:
      "Welcome to your first static blog post! This is powered by Next.js SSG and SQLite.",
    date: "2025-08-01",
  },
  {
    slug: "nextjs-ssg",
    title: "Learning Next.js Static Site Generation",
    content:
      "This post explains how to use getStaticProps and getStaticPaths for SSG.",
    date: "2025-08-02",
  },
  {
    slug: "sqlite-integration",
    title: "Integrating SQLite with Next.js",
    content:
      "Learn how to read data from SQLite at build time for static content.",
    date: "2025-08-03",
  },
  {
    slug: "react-to-next",
    title: "From React to Next.js",
    content: "A quick guide for React devs transitioning to Next.js and SSG.",
    date: "2025-08-04",
  },
  {
    slug: "deployment-tips",
    title: "Deploying Static Next.js Sites",
    content:
      "Best practices for deploying your static site to Vercel or other hosts.",
    date: "2025-08-05",
  },
  {
    slug: "tennis-us-open-day1",
    title: "Tennis US Open Day 1",
    content: "Highlights and results from the first day of the US Open 2025.",
    date: "2025-08-05",
  },
  {
    slug: "tennis-us-open-day2",
    title: "Tennis US Open Day 2",
    content: "Highlights and results from the second day of the US Open 2025.",
    date: "2025-08-05",
  },
  {
    slug: "tennis-us-open-day3",
    title: "Tennis US Open Day 3",
    content: "Highlights and results from the third day of the US Open 2025.",
    date: "2025-08-05",
  },
];

const insert = db.prepare(
  "INSERT OR REPLACE INTO posts (slug, title, content, date) VALUES (@slug, @title, @content, @date)"
);

//run count query to get count

for (const post of posts) {
  insert.run(post);
}

const { count } = db.prepare("SELECT COUNT(*) as count FROM posts").get();

console.log(`Seeded ${count} blog posts to blog.db`);
