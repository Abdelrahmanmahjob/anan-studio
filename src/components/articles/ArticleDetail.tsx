"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useRef } from "react";
import type { Article } from "@/data/articles";
import type { Locale } from "@/data/classes";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import styles from "./ArticlesPage.module.css";

registerGsapPlugins();

const copy = {
  en: { sample: "Sample article — dummy content", back: "All Articles", backLabel: "Back to all articles" },
  ar: { sample: "مقال تجريبي — محتوى افتراضي", back: "كل المقالات", backLabel: "العودة إلى جميع المقالات" },
} satisfies Record<Locale, Record<string, string>>;

export function ArticleDetail({ article }: { article: Article }) {
  const currentLocale = useLocale();
  const locale: Locale = currentLocale === "ar" ? "ar" : "en";
  const pageRef = useRef<HTMLElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const articleBodyRef = useRef<HTMLElement | null>(null);
  const sections = article.sections[locale];

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(heroContentRef.current, {
        y: 24,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
      });
      if (articleBodyRef.current) {
        gsap.from(articleBodyRef.current.querySelectorAll(".article-reveal"), {
          y: 22,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: articleBodyRef.current, start: "top 80%", once: true },
        });
      }
    });
    return () => media.revert();
  }, { scope: pageRef });

  return (
    <main className={styles.detailPage} ref={pageRef} dir={locale === "ar" ? "rtl" : "ltr"}>
      <section className={styles.detailHero} aria-labelledby="article-title">
        <Image src={article.image} alt={article.imageAlt[locale]} fill priority sizes="100vw" />
        <div className={styles.detailShade} />
        <div className={styles.detailContent} ref={heroContentRef}>
          <Link href="/articles" className={styles.backLink}>{copy[locale].backLabel}</Link>
          <p className={styles.sampleNotice}>{copy[locale].sample}</p>
          <div className={styles.detailMeta}>
            <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-GB", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(`${article.publishedAt}T12:00:00`))}</time>
            <span aria-hidden="true">·</span>
            <span>{article.category[locale]}</span>
          </div>
          <h1 id="article-title">{article.title[locale]}</h1>
          <p className={styles.detailExcerpt}>{article.excerpt[locale]}</p>
        </div>
      </section>
      <article className={styles.articleBody} ref={articleBodyRef}>
        {sections.map((section) => (
          <section className="article-reveal" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <Link href="/articles" className={styles.returnLink}>{copy[locale].back}</Link>
      </article>
    </main>
  );
}
