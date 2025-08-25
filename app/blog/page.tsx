// Blog index page - lists all blog posts
// ---
// This is a React Server Component (default in Next.js app directory).
// It uses static site generation (SSG):
//   - At build time, Next.js runs this file in Node.js, not in the browser.
//   - It reads all blog posts from SQLite using getAllPosts (see lib/db.ts).
//   - The output HTML is generated once and served statically (no runtime DB access).
//
// This pattern is ideal for blogs, docs, and other content that changes infrequently.

import { getAllPosts } from "../../lib/db";
import Link from "next/link";

export const dynamic = "force-static"; // Ensures SSG in Next.js app directory

export default function BlogIndex() {
  // This code runs at build time (Node.js, not browser)
  const posts = getAllPosts();
  return (
    <main className="max-w-2xl mx-auto px-4 py-12 bg-white dark:bg-[#181818] rounded-lg shadow-md mt-8">
      <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Blog
      </h1>
      <p className="text-gray-500 text-sm mb-8">
        (This page is statically generated from SQLite at build time)
      </p>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="border-b border-gray-200 dark:border-gray-700 pb-3"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="text-lg font-medium text-blue-700 dark:text-blue-400 hover:underline"
            >
              {post.title}
            </Link>
            <span className="ml-2 text-gray-400 text-sm">
              ({post.createdAt})
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
