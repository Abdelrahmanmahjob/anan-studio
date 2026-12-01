"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { gsap, registerGsapPlugins, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useEffect, useRef, useState } from "react";
import styles from "./SiteCTA.module.css";

registerGsapPlugins();

interface SiteCTAProps {
  title: string;
  description: string;
  buttonLabel: string;
  isArabic: boolean;
}

export function SiteCTA({ title, description, buttonLabel, isArabic }: SiteCTAProps) {
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [imageUnavailable, setImageUnavailable] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, isArabic]);

  useGSAP(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(content.children, {
        x: isArabic ? 28 : -28,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 80%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: sectionRef, dependencies: [isArabic] });

  return (
    pathname === "/contact" ? null : (
    <section ref={sectionRef} className={styles.ctaSection} dir={isArabic ? "rtl" : "ltr"} aria-labelledby="site-cta-title">
      <div className={`${styles.ctaFrame} ${imageUnavailable ? styles.noImage : ""}`}>
        <Image
          className={styles.ctaImage}
          src="/images/home/cta/cta-bg.webp"
          alt=""
          fill
          sizes="(max-width: 800px) 92vw, 96vw"
          onError={(event) => {
            event.currentTarget.style.visibility = "hidden";
            setImageUnavailable(true);
          }}
        />
        <div className={styles.ctaScrim} aria-hidden="true" />
        <div ref={contentRef} className={styles.ctaContent}>
          <h2 id="site-cta-title">{title}</h2>
          <p>{description}</p>
          <Link className={styles.ctaButton} href="/contact">
            {buttonLabel}
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
    </section>
    )
  );
}
