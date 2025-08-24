import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Blogs</h1>
      <Link href="/blog">Go to Blog</Link>
    </div>
  );
}
