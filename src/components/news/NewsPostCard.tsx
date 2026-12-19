import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, type NewsPost } from "@/lib/news-data";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function categoryLabel(key: string): string {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

export function NewsPostCard({
  post,
  featured = false,
}: {
  post: NewsPost;
  featured?: boolean;
}) {
  const image = post.imageUrl ?? post.images?.[0]?.url;
  const imageAlt = post.imageAlt ?? post.images?.[0]?.alt ?? "";

  return (
    <Link
      href={`/news/${post.slug}`}
      className={`group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
        featured && image
          ? "overflow-hidden bg-muted/40 sm:grid sm:grid-cols-[minmax(0,1.3fr)_minmax(19rem,0.8fr)]"
          : ""
      }`}
    >
      {image ? (
        <div
          className={`relative overflow-hidden bg-muted ${
            featured
              ? "aspect-[16/10] sm:aspect-auto sm:min-h-[25rem]"
              : "aspect-[16/10]"
          }`}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes={
              featured
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 760px"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div
        className={`flex flex-col ${
          featured
            ? "justify-center px-6 py-7 sm:px-8 sm:py-10 lg:px-12"
            : "pt-4"
        }`}
      >
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">
            {categoryLabel(post.category)}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </div>
        <h2
          className={`mt-3 font-display font-semibold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary ${
            featured
              ? "text-2xl sm:text-3xl lg:text-4xl"
              : "text-xl sm:text-2xl"
          }`}
        >
          {post.title}
        </h2>
        <p
          className={`mt-3 leading-relaxed text-muted-foreground ${
            featured
              ? "line-clamp-4 text-base sm:text-lg"
              : "line-clamp-3 text-sm sm:text-base"
          }`}
        >
          {post.excerpt}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
          Read story
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
