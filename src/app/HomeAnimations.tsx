"use client";

import { useEffect } from "react";

export function HomeAnimations() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".home-page");
    if (
      !page ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const elements = Array.from(
      page.querySelectorAll<HTMLElement>("[data-home-reveal]"),
    );
    const revealCounts = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-home-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((element) => {
      const section = element.closest("section") ?? page;
      const index = revealCounts.get(section) ?? 0;
      revealCounts.set(section, index + 1);
      element.style.setProperty(
        "--home-reveal-delay",
        `${Math.min(index, 5) * 70}ms`,
      );

      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.9) {
        element.setAttribute("data-home-revealed", "true");
      } else {
        observer.observe(element);
      }
    });

    page.setAttribute("data-home-motion-ready", "true");

    return () => {
      observer.disconnect();
      page.removeAttribute("data-home-motion-ready");
      elements.forEach((element) => {
        element.removeAttribute("data-home-revealed");
        element.style.removeProperty("--home-reveal-delay");
      });
    };
  }, []);

  return null;
}
