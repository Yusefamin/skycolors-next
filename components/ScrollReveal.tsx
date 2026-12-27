"use client";

import { useEffect } from "react";

/** Plays the entrance animation of every block that has an `animation` prop. */
export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        const element = target as HTMLElement;
        element.classList.remove("elementor-invisible");
        element.classList.add("animated", element.dataset.animation!);
        observer.unobserve(element);
      }
    });
    document.querySelectorAll("[data-animation]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}
