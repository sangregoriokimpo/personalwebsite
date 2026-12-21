import { getBlogPosts } from "@/data/blog";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Blog",
  description: "Notes on robotics, astronautics, simulation, and life.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const sortedPosts = [...posts].sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
  );

  return (
    <main className="mx-auto flex max-w-3xl flex-col space-y-6">
      <div className="liquid-glass rounded-[2px] px-5 py-4">
        <h1 className="ra-gradient-text w-fit text-2xl font-semibold tracking-tight sm:text-3xl">
          Blog
        </h1>
      </div>

      <div className="space-y-4">
        {sortedPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="liquid-glass group flex items-start justify-between gap-4 rounded-[2px] p-5 transition-colors hover:bg-white/[0.06]"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400 tabular-nums">
                {post.metadata.publishedAt}
              </p>
              <h2 className="ra-gradient-text w-fit text-lg font-semibold tracking-tight">
                {post.metadata.title}
              </h2>
              {post.metadata.summary && (
                <p className="text-sm text-zinc-300">{post.metadata.summary}</p>
              )}
            </div>
            <ArrowUpRight className="mt-1 size-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f26cb4]" />
          </Link>
        ))}
      </div>
    </main>
  );
}
