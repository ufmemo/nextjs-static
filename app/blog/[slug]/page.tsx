// Blog post page - statically generated for each post
// ---
// This is a React Server Component (default in Next.js app directory).
// It uses static site generation (SSG):
//   - At build time, Next.js generates a static HTML file for every blog post.
//   - It reads the post data from SQLite using getPostBySlug (see lib/db.ts).
//   - No database is needed at runtime; all content is pre-rendered.
//
// Key SSG functions:
//   - generateStaticParams: tells Next.js which slugs to pre-render.
//   - The page component receives the slug as a prop and fetches the post.

import Link from "next/link";
import { getAllPosts, getPostBySlug } from "../../../lib/db";
import { notFound } from "next/navigation";

export const dynamicParams = false; // Ensures SSG for all slugs

// Next.js SSG: generate static params for all posts at build time
export async function generateStaticParams() {
  // This runs at build time (Node.js, not browser)
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  // This code runs at build time for each slug
  const post = getPostBySlug(params.slug);
  if (!post) return notFound();
  return (
    <main className="max-w-2xl mx-auto px-4 py-12 bg-white dark:bg-[#181818] rounded-lg shadow-md mt-8">
      <Link
        href="/blog"
        className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-6 inline-block"
      >
        ← Back to blog
      </Link>
      <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100">
        {post.title}
      </h1>
      <p className="text-gray-500 text-sm mb-6">{post.createdAt}</p>
      <article className="prose prose-neutral dark:prose-invert mb-8">
        {post.content}
      </article>
      <p className="text-xs text-gray-400">
        (This page is statically generated from SQLite at build time)
      </p>
    </main>
  );
}
