import Link from "next/link";
import { ArrowLeft, ImageIcon, Play } from "lucide-react";
import {
  AUTHOR,
  getNewsPosts,
  PLACEHOLDER,
  type NewsPost,
} from "@/lib/news-data";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function ImagePlaceholder({ aspect = "16/9" }: { aspect?: string }) {
  return (
    <div
      className="flex items-center justify-center rounded-xl bg-muted text-muted-foreground"
      style={{ aspectRatio: aspect }}
    >
      <ImageIcon className="h-8 w-8 opacity-40" />
    </div>
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInline(line: string): string {
  return escapeHtml(line)
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" class="text-primary underline underline-offset-4 hover:opacity-80" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-foreground">$1</strong>');
}

function renderBody(body: string): string {
  const html: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  for (const raw of body.split("\n")) {
    const line = raw.trim();

    if (!line) {
      closeList();
      continue;
    }

    if (line.startsWith("- ")) {
      if (!inList) {
        html.push('<ul class="ml-6 list-disc space-y-1">');
        inList = true;
      }
      html.push(
        `<li class="text-foreground">${renderInline(line.slice(2))}</li>`,
      );
      continue;
    }

    closeList();

    if (line.startsWith("## ")) {
      html.push(
        `<h2 class="mt-10 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">${renderInline(line.slice(3))}</h2>`,
      );
      continue;
    }

    html.push(
      `<p class="text-foreground leading-7 sm:leading-8">${renderInline(line)}</p>`,
    );
  }

  closeList();
  return html.join("");
}

export function NewsPostDetail({ post }: { post: NewsPost }) {
  const images = post.images?.length
    ? post.images
    : post.imageUrl
      ? [{ url: post.imageUrl, alt: post.imageAlt ?? "" }]
      : [];
  const featuredVideo = post.videos?.find((video) => video.featured);
  const recapVideos = post.videos?.filter((video) => !video.featured) ?? [];
  const moreNews = getNewsPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      {/* Back link */}
      <div className="shell pt-8">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to news
        </Link>
      </div>

      {/* Post content */}
      <article className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12">
        <header className="max-w-5xl">
          {/* Author row */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-muted sm:h-12 sm:w-12">
              <img
                src={AUTHOR.avatar}
                alt={AUTHOR.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="font-display text-base font-semibold text-foreground">
                {AUTHOR.name}
              </div>
              <div className="text-sm text-muted-foreground">
                {formatDate(post.publishedAt)}
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="mt-6 max-w-5xl text-balance font-display text-3xl font-semibold leading-tight tracking-tight sm:mt-8 sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
        </header>

        {images.length > 0 || featuredVideo ? (
          <section className="mt-10 space-y-8 sm:mt-12" aria-label="Post media">
            {images.length > 0 ? (
              <div
                className={`grid gap-5 sm:gap-6 ${
                  images.length > 1
                    ? "md:grid-cols-2 md:items-end"
                    : "max-w-4xl"
                }`}
              >
                {images.map((image, index) => (
                  <figure
                    key={`${image.url}-${index}`}
                    className="w-full overflow-hidden rounded-xl bg-muted/20"
                  >
                    {image.url === PLACEHOLDER ? (
                      <ImagePlaceholder />
                    ) : (
                      <img
                        src={image.url}
                        alt={image.alt ?? ""}
                        className="mx-auto block h-auto max-h-[75vh] w-full object-contain"
                      />
                    )}
                    {image.caption ? (
                      <figcaption className="px-4 py-3 text-sm text-muted-foreground sm:px-5">
                        {image.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            ) : null}
            {featuredVideo ? (
              <div className="max-w-4xl">
                {featuredVideo.embedUrl ? (
                  <>
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                      <iframe
                        src={featuredVideo.embedUrl}
                        title={featuredVideo.title}
                        className="absolute inset-0 h-full w-full"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                    <a
                      href={featuredVideo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-foreground underline decoration-primary underline-offset-4 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                      Watch on Facebook
                    </a>
                  </>
                ) : (
                  <a
                    href={featuredVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex aspect-video flex-col items-center justify-center gap-4 rounded-xl bg-muted px-6 text-center transition-colors hover:bg-muted/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-105">
                      <Play
                        className="ml-1 h-7 w-7 fill-current"
                        aria-hidden="true"
                      />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-semibold text-foreground sm:text-xl">
                        {featuredVideo.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        Watch on Facebook
                      </span>
                    </span>
                  </a>
                )}
              </div>
            ) : null}
          </section>
        ) : null}

        {recapVideos.length > 0 ? (
          <section className="mt-8" aria-labelledby="recap-videos">
            <h2
              id="recap-videos"
              className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Enactus World Cup 2026 recaps
            </h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base text-foreground sm:text-lg">
              {recapVideos.map((video) => (
                <li key={video.url}>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 hover:opacity-80"
                  >
                    {video.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-10 sm:mt-14 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(17rem,1fr)] lg:gap-14">
          {/* Body */}
          <div
            className="space-y-5 text-base sm:text-lg [&_h2:first-child]:mt-0 [&_li]:leading-7 [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:text-foreground"
            dangerouslySetInnerHTML={{ __html: renderBody(post.body) }}
          />

          <aside className="mt-12 bg-muted/40 p-5 sm:p-7 lg:sticky lg:top-10 lg:mt-0 lg:self-start">
            <h2 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
              More news
            </h2>
            <ul className="mt-5 space-y-5">
              {moreNews.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/news/${item.slug}`}
                    className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <span className="block font-display text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {formatDate(item.publishedAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>
    </div>
  );
}
