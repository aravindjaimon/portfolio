import type { Metadata } from "next";
import { Rss } from "lucide-react";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { getPublishedPosts, getFeaturedPosts, getAllTags } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Engineering notes | Aravind Jaimon",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Engineering notes | Aravind Jaimon", url: "/blog" },
  description:
    "Things I've built, and what I'd do differently. By Aravind Jaimon.",
};

export default function BlogPage() {
  const posts = getPublishedPosts();
  const featured = getFeaturedPosts();
  const tags = getAllTags();

  return (
    <main id="main-content" className="min-h-screen">
      <header>
        <div className="px-[var(--pad)] pt-12 md:pt-20 pb-4 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <h1 className="display text-[clamp(2rem,6vw,5.25rem)] mb-6">
              Engineering notes
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed">
              Things I&apos;ve built, and what I&apos;d do differently.
            </p>
          </div>
          <a
            href="/feed.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-2 w-fit"
          >
            <Rss size={14} aria-hidden />
            RSS
          </a>
        </div>
      </header>

      <div className="px-[var(--pad)] py-12 sm:py-16">
        <BlogGrid posts={posts} featured={featured} tags={tags} />
      </div>
    </main>
  );
}
