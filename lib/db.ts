// Utility for reading blog posts from SQLite for SSG
// Used by Next.js getStaticProps/getStaticPaths at build time
// Uses better-sqlite3 (synchronous, works in Node.js only)

import Database from "better-sqlite3";
import path from "path";

// Always resolve the DB path relative to the project root
const dbPath = path.join(process.cwd(), "blog.db");
const db = new Database(dbPath);

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  content: string;
  date: string;
};

export function getAllPosts(): BlogPost[] {
  return db
    .prepare("SELECT * FROM posts ORDER BY date DESC")
    .all() as BlogPost[];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return db.prepare("SELECT * FROM posts WHERE slug = ?").get(slug) as
    | BlogPost
    | undefined;
}
