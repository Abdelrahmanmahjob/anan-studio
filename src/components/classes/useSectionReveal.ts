"use client";

import { useRef } from "react";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";

registerGsapPlugins();

export function useSectionReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useGSAP(() => {
    const element = ref.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(element, {
        y: 34,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 82%", once: true },
      });

      const items = element.querySelectorAll<HTMLElement>("[data-reveal-item]");
      if (items.length) {
        gsap.from(items, {
          y: 22,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 78%", once: true },
        });
      }
    });

    return () => media.revert();
  }, { scope: ref });

  return ref;
}
