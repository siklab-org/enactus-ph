import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  AUTHOR,
  CATEGORIES,
  type NewsPost,
} from "@/lib/news-data";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function categoryLabel(key: string): string {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

export function NewsPostCard({ post }: { post: NewsPost }) {
  const image = post.imageUrl ?? post.images?.[0]?.url;
  const imageAlt = post.imageAlt ?? post.images?.[0]?.alt ?? "";

  return (
    <Link
      href={`/news/${post.slug}`}
      className={cn(
        "group block rounded-2xl border border-border/40 bg-background transition-all duration-200 ease-out hover:-translate-y-1 hover:border-border/80 hover:shadow-[0_8px_30px_oklch(0_0_0/0.12)]",
        image
          ? "overflow-hidden sm:grid sm:grid-cols-[minmax(0,0.38fr)_minmax(0,1fr)]"
          : "px-5 py-6 sm:px-6",
      )}
    >
      {image ? (
        <div className="relative aspect-[16/9] overflow-hidden bg-muted sm:aspect-[4/3]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 38vw, 320px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className={cn(image && "p-5 sm:px-3 sm:py-2")}>
        {/* Author row + category tag */}
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full">
            <Image
              src={AUTHOR.avatar}
              alt={AUTHOR.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 items-center justify-between gap-2">
            <div>
              <div className="font-display text-sm font-semibold text-foreground">
                {AUTHOR.name}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                {formatDate(post.publishedAt)}
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-border/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {categoryLabel(post.category)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="mt-4">
          <h2 className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
            {post.title}
          </h2>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </div>

        {/* Divider + meta */}
        <div className="mt-5 border-t border-border/40 pt-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
            Read more
          </span>
        </div>
      </div>
    </Link>
  );
}
