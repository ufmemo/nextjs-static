import { eq } from "drizzle-orm";

// Utility for reading blog posts from SQLite for SSG
// Used by Next.js getStaticProps/getStaticPaths at build time
// Uses Drizzle ORM (synchronous, works in Node.js only)

import { db } from "./drizzle";
import { posts } from "./schema";

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  content: string;
  createdAt: string;
};

export function getAllPosts(): BlogPost[] {
  return db.select().from(posts).orderBy(posts.createdAt).all() as BlogPost[];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return db.select().from(posts).where(eq(posts.slug, slug)).get() as
    | BlogPost
    | undefined;
}
