import type { Metadata } from "next";
import { NewsFeed } from "@/components/news/NewsFeed";
import { NewsSidebar } from "@/components/news/NewsSidebar";
import type { NewsCategory } from "@/lib/news-data";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Latest news, announcements, and updates from Enactus Philippines — partnerships, events, and community impact stories.",
};

export default async function NewsPage(props: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await props.searchParams;
  const activeCategory = (category as NewsCategory) || undefined;

  return (
    <div className="min-h-screen bg-background">
      <header className="shell pb-8 pt-12 sm:pt-16 md:pb-10">
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          News &amp; Updates
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Stories, announcements, and ideas from the Enactus Philippines community.
        </p>
      </header>
      <section className="shell pb-20 md:pb-28">
        <NewsSidebar active={activeCategory} />
        <div className="mt-8 sm:mt-12">
          <NewsFeed category={activeCategory} />
        </div>
      </section>
    </div>
  );
}
