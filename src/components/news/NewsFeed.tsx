import { NewsPostCard } from "./NewsPostCard";
import { getNewsPosts, type NewsCategory } from "@/lib/news-data";

export function NewsFeed({ category }: { category?: NewsCategory }) {
  const posts = getNewsPosts(category);

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="font-display text-xl font-semibold text-muted-foreground">
          No news posts yet
        </div>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Check back soon for the latest updates from Enactus Philippines.
        </p>
      </div>
    );
  }

  const [featuredPost, ...remainingPosts] = posts;

  return (
    <div className="w-full">
      <NewsPostCard post={featuredPost} featured />
      {remainingPosts.length > 0 ? (
        <section className="mt-14 sm:mt-20" aria-labelledby="more-stories-title">
          <h2
            id="more-stories-title"
            className="mb-7 text-2xl font-semibold tracking-tight text-foreground sm:mb-9 sm:text-3xl"
          >
            More stories
          </h2>
          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {remainingPosts.map((post) => (
              <NewsPostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
