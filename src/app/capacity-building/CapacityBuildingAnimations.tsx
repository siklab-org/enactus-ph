"use client";

import { useEffect } from "react";

export function CapacityBuildingAnimations() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-capacity-page]");
    if (
      !page ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const elements = page.querySelectorAll<HTMLElement>("[data-cb-reveal]");
    const revealCounts = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((element) => {
      const group =
        element.closest("[data-cb-reveal-group]") ?? element.closest("section") ?? page;
      const index = revealCounts.get(group) ?? 0;
      revealCounts.set(group, index + 1);
      element.style.setProperty(
        "--cb-reveal-delay",
        `${Math.min(index, 5) * 70}ms`,
      );

      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) {
        element.setAttribute("data-revealed", "true");
      } else {
        observer.observe(element);
      }
    });

    page.setAttribute("data-motion-ready", "true");

    return () => {
      observer.disconnect();
      page.removeAttribute("data-motion-ready");
      elements.forEach((element) => {
        element.removeAttribute("data-revealed");
        element.style.removeProperty("--cb-reveal-delay");
      });
    };
  }, []);

  return null;
}
