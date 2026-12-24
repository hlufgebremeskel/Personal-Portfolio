"use client";

import { useEffect, useState } from "react";

export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: prefersReduced ? "auto" : "smooth",
    block: "start",
  });

  if (window.location.hash !== `#${sectionId}`) {
    window.history.replaceState(null, "", `#${sectionId}`);
  }
}

export function useActiveSection(sectionIds: ReadonlyArray<string>): string {
  const [activeId, setActiveId] = useState<string>(() => sectionIds[0] ?? "");

  useEffect(() => {
    if (sectionIds.length === 0) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleRatios = new Map<string, number>();

    const updateFromScrollEdge = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const lastId = sectionIds[sectionIds.length - 1];
      if (lastId && docHeight > window.innerHeight && scrollBottom >= docHeight - 24) {
        setActiveId(lastId);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (updateFromScrollEdge()) {
          return;
        }

        const firstVisible = sectionIds.find((id) => visibleRatios.has(id));
        if (firstVisible) {
          setActiveId(firstVisible);
        }
      },
      {
        rootMargin: "-15% 0px -60% 0px",
        threshold: [0, 0.15, 0.4, 0.75],
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    const handleScroll = () => {
      if (window.scrollY < 48) {
        const firstId = sectionIds[0];
        if (firstId) {
          setActiveId(firstId);
        }
        return;
      }
      updateFromScrollEdge();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sectionIds]);

  return activeId;
}
