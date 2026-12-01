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
  en: { heading: "Latest Articles", sample: "Sample articles — dummy content", back: "Read article" },
  ar: { heading: "أحدث المقالات", sample: "مقالات تجريبية — محتوى افتراضي", back: "اقرأ المقال" },
} satisfies Record<Locale, Record<string, string>>;

function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

export function ArticlesGrid({ articles }: { articles: Article[] }) {
  const currentLocale = useLocale();
  const locale: Locale = currentLocale === "ar" ? "ar" : "en";
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(headingRef.current, {
        y: 20,
        autoAlpha: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true },
      });
      gsap.from(cardRefs.current.filter(Boolean), {
        y: 28,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: sectionRef });

  return (
    <main className={styles.page} dir={locale === "ar" ? "rtl" : "ltr"}>
      <section className={styles.listing} ref={sectionRef} aria-labelledby="articles-title">
        <header className={styles.listingHeader}>
          <p>{copy[locale].sample}</p>
          <h1 ref={headingRef} id="articles-title">{copy[locale].heading}</h1>
        </header>
        <div className={styles.grid}>
          {articles.map((article, index) => (
            <article className={styles.card} key={article.slug} ref={(element) => { cardRefs.current[index] = element; }}>
              <Link className={styles.cardLink} href={`/articles/${article.slug}`} aria-label={`${article.title[locale]} — ${copy[locale].back}`}>
                <div className={styles.cardImage}>
                  <Image src={article.image} alt={article.imageAlt[locale]} fill sizes="(max-width: 700px) 92vw, (max-width: 1000px) 45vw, 30vw" />
                </div>
                <div className={styles.cardMeta}>
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.category[locale]}</span>
                </div>
                <h2>{article.title[locale]}</h2>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
