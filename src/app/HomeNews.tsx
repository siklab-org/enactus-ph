"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { NewsCategory } from "@/lib/news-data";

export interface HomeNewsPost {
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  publishedAt: string;
  image: string;
  imageAlt: string;
}

const postsPerPage = 2;

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-PH", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function HomeNews({ posts }: { posts: HomeNewsPost[] }) {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(posts.length / postsPerPage);
  const visiblePosts = posts.slice(
    page * postsPerPage,
    (page + 1) * postsPerPage,
  );
  const firstPost = page * postsPerPage + 1;
  const lastPost = Math.min((page + 1) * postsPerPage, posts.length);

  return (
    <>
      <div className="home-news-list" key={page}>
        {visiblePosts.map((post) => (
          <article className="home-news-item" key={post.slug}>
            <Link className="home-news-card" href={`/news/${post.slug}`}>
              <div className="home-news-image">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, 45vw"
                />
              </div>
              <div className="home-news-copy">
                <div className="home-news-meta">
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                  <span className="home-news-category">{post.category}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="home-news-read">
                  Read story <ArrowUpRight aria-hidden="true" size={18} />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      {pageCount > 1 ? (
        <nav className="home-news-pagination" aria-label="Recent news pages">
          {page > 0 ? (
            <button
              className="home-news-page-button"
              type="button"
              onClick={() => setPage((currentPage) => currentPage - 1)}
            >
              <ArrowLeft aria-hidden="true" size={18} />
              Previous
            </button>
          ) : null}
          <span aria-live="polite" aria-atomic="true">
            Showing {firstPost}-{lastPost} of {posts.length}
          </span>
          {page < pageCount - 1 ? (
            <button
              className="home-news-page-button"
              type="button"
              onClick={() => setPage((currentPage) => currentPage + 1)}
            >
              Next
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          ) : null}
        </nav>
      ) : null}
    </>
  );
}
