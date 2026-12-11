import { allPosts } from "content-collections";
import Link from "next/link";
import type { Metadata } from "next";
import { paginate, normalizePage } from "@/lib/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on software development, life, and more.",
  openGraph: {
    title: "Blog",
    description: "Thoughts on software development, life, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog",
    description: "Thoughts on software development, life, and more.",
  },
};

const PAGE_SIZE = 5;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;

  const posts = allPosts;
  const sortedPosts = [...posts].sort((a, b) => {
    if (new Date(a.publishedAt) > new Date(b.publishedAt)) {
      return -1;
    }
    return 1;
  });

  const totalPages = Math.ceil(sortedPosts.length / PAGE_SIZE);
  const currentPage = normalizePage(pageParam, totalPages);
  const { items: paginatedPosts, pagination } = paginate(sortedPosts, {
    page: currentPage,
    pageSize: PAGE_SIZE,
  });

  return (
    <main className="container-page py-16 sm:py-24">
      <section id="blog" className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-8">
          <div className="flex flex-col gap-3">
            <h1 className="text-display-s text-ink">Blog</h1>
            <p className="text-lead text-ink-2">
              My thoughts on software development, life, and more
            </p>
          </div>
          <p className="measured text-sm text-dim">
            {sortedPosts.length} posts
          </p>
        </div>

        {paginatedPosts.length > 0 ? (
          <>
            <ol className="flex flex-col">
              {paginatedPosts.map((post, id) => {
                const slug = post._meta.path.replace(/\.mdx$/, "");
                const indexNumber = (pagination.page - 1) * PAGE_SIZE + id + 1;
                return (
                  <li key={slug} className="border-b border-rule">
                    <Link
                      className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 py-6 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:items-baseline sm:py-8"
                      href={`/blog/${slug}`}
                    >
                      <span className="measured text-sm text-dim">
                        {String(indexNumber).padStart(2, "0")}
                      </span>
                      <span className="flex min-w-0 flex-col gap-2">
                        <span className="text-title font-medium leading-snug tracking-[-0.015em] text-ink transition-colors duration-(--dur-micro) group-hover:text-signal-text">
                          {post.title}
                        </span>
                        <span className="max-w-[60ch] text-ink-2">
                          {post.summary}
                        </span>
                      </span>
                      <time className="measured col-start-2 text-sm text-cool sm:col-start-3">
                        {post.publishedAt}
                      </time>
                    </Link>
                  </li>
                );
              })}
            </ol>

            {/* Pagination Controls */}
            {pagination.totalPages > 1 && (
              <nav
                aria-label="Pages"
                className="mt-10 flex flex-row items-center justify-between gap-3"
              >
                <p className="measured text-sm text-dim">
                  Page {pagination.page} of {pagination.totalPages}
                </p>
                <div className="flex gap-2">
                  {pagination.hasPreviousPage ? (
                    <Link
                      href={`/blog?page=${pagination.page - 1}`}
                      className="btn btn-sm"
                    >
                      <ChevronLeft className="size-4" aria-hidden />
                      Previous
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="btn btn-sm cursor-not-allowed opacity-50"
                    >
                      <ChevronLeft className="size-4" aria-hidden />
                      Previous
                    </span>
                  )}
                  {pagination.hasNextPage ? (
                    <Link
                      href={`/blog?page=${pagination.page + 1}`}
                      className="btn btn-sm"
                    >
                      Next
                      <ChevronRight className="size-4" aria-hidden />
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="btn btn-sm cursor-not-allowed opacity-50"
                    >
                      Next
                      <ChevronRight className="size-4" aria-hidden />
                    </span>
                  )}
                </div>
              </nav>
            )}
          </>
        ) : (
          <p className="py-16 text-ink-2">No posts yet</p>
        )}
      </section>
    </main>
  );
}
