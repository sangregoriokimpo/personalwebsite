import BlurFade from "@/components/magicui/blur-fade";
import { getBlogPosts } from "@/data/blog";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Blog",
  description: "Notes on robotics, astronautics, simulation, and life.",
};

const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const sortedPosts = [...posts].sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
  );

  return (
    <main className="mx-auto flex max-w-3xl flex-col space-y-6">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="liquid-glass rounded-md px-5 py-4">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Blog
          </h1>
        </div>
      </BlurFade>

      <div className="space-y-4">
        {sortedPosts.map((post, id) => (
          <BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.05} key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="liquid-glass group flex items-start justify-between gap-4 rounded-md p-5 transition-colors hover:border-[#e03e3e]/60"
            >
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground tabular-nums">
                  {post.metadata.publishedAt}
                </p>
                <h2 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-[#e03e3e]">
                  {post.metadata.title}
                </h2>
                {post.metadata.summary && (
                  <p className="text-sm text-muted-foreground">
                    {post.metadata.summary}
                  </p>
                )}
              </div>
              <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#e03e3e]" />
            </Link>
          </BlurFade>
        ))}
      </div>
    </main>
  );
}
