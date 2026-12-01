"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let isRegistered = false;

/**
 * Registers GSAP plugins once on the client.
 * Safe to call multiple times across client components.
 */
export function registerGsapPlugins(): void {
  if (typeof window === "undefined" || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  isRegistered = true;
}

export { gsap, ScrollTrigger, useGSAP };
