import Link from "next/link";
import { CATEGORIES, getNewsPosts, type NewsCategory } from "@/lib/news-data";

export function NewsSidebar({ active }: { active?: NewsCategory }) {
  const counts = CATEGORIES.map((cat) => ({
    ...cat,
    count: cat.key === "all" ? getNewsPosts().length : getNewsPosts(cat.key).length,
  }));

  return (
    <aside>
      <nav
        aria-label="News categories"
        className="flex gap-6 overflow-x-auto border-y border-border/60 py-2 sm:gap-9"
      >
        {counts.map(({ key, label, count }) => {
          const href = key === "all" ? "/news" : `/news?category=${key}`;
          const isActive = active === key || (!active && key === "all");
          return (
            <Link
              key={key}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`relative inline-flex shrink-0 items-center gap-2 py-3 text-sm font-semibold transition-colors hover:text-foreground ${
                isActive
                  ? "text-foreground after:absolute after:inset-x-0 after:-bottom-[9px] after:h-1 after:bg-primary"
                  : "text-muted-foreground"
              }`}
            >
              {label}
              <span className="text-xs font-normal text-muted-foreground">
                {count}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
