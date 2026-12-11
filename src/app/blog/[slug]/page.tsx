import { allPosts } from "content-collections";
import { formatDate } from "@/lib/utils";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { mdxComponents } from "@/mdx-components";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

function getSortedPosts() {
  return [...allPosts].sort((a, b) => {
    if (new Date(a.publishedAt) > new Date(b.publishedAt)) {
      return -1;
    }
    return 1;
  });
}

export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post._meta.path.replace(/\.mdx$/, ""),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = allPosts.find((p) => p._meta.path.replace(/\.mdx$/, "") === slug);

  if (!post) {
    return undefined;
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${DATA.url}/blog/${slug}`,
      ...(image && {
        images: [
          {
            url: `${DATA.url}${image}`,
          },
        ],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image && {
        images: [`${DATA.url}${image}`],
      }),
    },
  };
}

export default async function Blog({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const sortedPosts = getSortedPosts();
  const currentIndex = sortedPosts.findIndex(
    (p) => p._meta.path.replace(/\.mdx$/, "") === slug
  );
  const post = sortedPosts[currentIndex];

  if (!post) {
    notFound();
  }

  const previousPost = currentIndex > 0 ? sortedPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < sortedPosts.length - 1 ? sortedPosts[currentIndex + 1] : null;

  const getSlug = (post: (typeof sortedPosts)[0]) =>
    post._meta.path.replace(/\.mdx$/, "");

  const jsonLdContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    description: post.summary,
    image: post.image
      ? `${DATA.url}${post.image}`
      : `${DATA.url}/blog/${slug}/opengraph-image`,
    url: `${DATA.url}/blog/${slug}`,
    author: {
      "@type": "Person",
      name: DATA.name,
    },
  }).replace(/</g, "\\u003c");

  return (
    <main className="container-page py-12 sm:py-20">
      <section id="blog" className="mx-auto max-w-[44rem]">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: jsonLdContent,
          }}
        />
        <Link
          href="/blog"
          className="mb-10 inline-flex items-center gap-1 text-sm text-ink-2 transition-colors duration-(--dur-micro) hover:text-ink"
          aria-label="Back to Blog"
        >
          <ChevronLeft className="size-4" aria-hidden />
          Blog
        </Link>
        <header className="flex flex-col gap-4 border-b border-rule pb-8">
          <h1 className="text-display-s text-ink">{post.title}</h1>
          <time
            dateTime={post.publishedAt}
            className="measured text-sm text-cool"
          >
            {formatDate(post.publishedAt)}
          </time>
        </header>
        <article className="prose mt-10 max-w-none text-pretty dark:prose-invert">
          <MDXContent code={post.mdx} components={mdxComponents} />
        </article>

        <nav
          aria-label="More posts"
          className="mt-16 grid gap-px overflow-hidden rounded-[10px] border border-rule bg-rule sm:grid-cols-2"
        >
          {previousPost ? (
            <Link
              href={`/blog/${getSlug(previousPost)}`}
              className="group flex flex-col gap-2 bg-paper-2 p-6 transition-colors duration-(--dur-micro) hover:bg-paper-3"
            >
              <span className="flex items-center gap-1 text-sm text-dim">
                <ChevronLeft className="size-4" aria-hidden />
                Previous
              </span>
              <span className="font-medium text-ink wrap-break-word">
                {previousPost.title}
              </span>
            </Link>
          ) : (
            <div className="hidden bg-paper-2 sm:block" />
          )}

          {nextPost ? (
            <Link
              href={`/blog/${getSlug(nextPost)}`}
              className="group flex flex-col gap-2 bg-paper-2 p-6 text-right transition-colors duration-(--dur-micro) hover:bg-paper-3"
            >
              <span className="flex items-center justify-end gap-1 text-sm text-dim">
                Next
                <ChevronRight className="size-4" aria-hidden />
              </span>
              <span className="font-medium text-ink wrap-break-word">
                {nextPost.title}
              </span>
            </Link>
          ) : (
            <div className="hidden bg-paper-2 sm:block" />
          )}
        </nav>
      </section>
    </main>
  );
}
