import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata | undefined> {
  const post = await getPost(params.slug);
  if (!post) return undefined;

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  const ogImage = image
    ? `${DATA.url}${image}`
    : `${DATA.url}/og?title=${title}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${DATA.url}/blog/${post.slug}`,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <section id="blog" className="mx-auto max-w-3xl space-y-5">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${DATA.url}${post.metadata.image}`
              : `${DATA.url}/og?title=${post.metadata.title}`,
            url: `${DATA.url}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: DATA.name,
            },
          }),
        }}
      />

      <Link
        href="/blog"
        className="liquid-glass inline-flex items-center gap-2 rounded-[2px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to Blog</span>
      </Link>

      <div className="liquid-glass rounded-[2px] p-6 sm:p-8">
        <header className="mb-8 border-b border-white/[0.1] pb-5">
          <Suspense fallback={<p className="h-5" />}>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {formatDate(post.metadata.publishedAt)}
            </p>
          </Suspense>
          <h1 className="ra-gradient-text mt-2 w-fit text-2xl font-semibold tracking-tight sm:text-3xl">
            {post.metadata.title}
          </h1>
          {post.metadata.summary && (
            <p className="mt-2 text-sm text-muted-foreground">
              {post.metadata.summary}
            </p>
          )}
        </header>

        <article
          className="prose max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-[#818cf8] prose-img:rounded-sm prose-img:border prose-img:border-white/15 prose-pre:border prose-pre:border-white/10 prose-pre:bg-black/50"
          dangerouslySetInnerHTML={{ __html: post.source }}
        />
      </div>
    </section>
  );
}
