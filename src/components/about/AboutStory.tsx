"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import type { Locale } from "@/data/classes";
import styles from "./AboutPage.module.css";

registerGsapPlugins();

const copy = {
  en: {
    eyebrow: "A place to return to yourself",
    title: "Movement designed for real life",
    paragraphs: [
      "At Anan Studio, movement is a way to feel more at home in your body. Each practice makes room for strength, ease, and the pace that feels right for you.",
      "We bring considered teaching and thoughtful details together to make every visit feel personal, calm, and grounded.",
    ],
    mainAlt: "A student finding a moment of stillness after practice",
    detailAlt: "Sunlight falling across the studio floor",
  },
  ar: {
    eyebrow: "مساحة تعود فيها إلى ذاتك",
    title: "حركة تناسب تفاصيل الحياة",
    paragraphs: [
      "في أنان ستوديو، تمنحك الحركة شعورًا أكبر بالراحة في جسدك. تترك كل ممارسة مساحة للقوة والهدوء والوتيرة التي تناسبك.",
      "نجمع بين التوجيه المدروس والتفاصيل المتقنة لتكون كل زيارة تجربة شخصية وهادئة ومتوازنة.",
    ],
    mainAlt: "متدربة تستمتع بلحظة هدوء بعد الممارسة",
    detailAlt: "ضوء الشمس ينساب على أرضية الاستوديو",
  },
} satisfies Record<Locale, { eyebrow: string; title: string; paragraphs: string[]; mainAlt: string; detailAlt: string }>;

export function AboutStory({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const imagesRef = useRef<HTMLDivElement | null>(null);
  const text = copy[locale];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo([copyRef.current, imagesRef.current], { y: 28, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} className={styles.story} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="about-story-title">
      <div ref={copyRef} className={styles.storyCopy}>
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h2 id="about-story-title">{text.title}</h2>
        {text.paragraphs.map((paragraph) => <p key={paragraph} className={styles.bodyCopy}>{paragraph}</p>)}
      </div>
      <div ref={imagesRef} className={styles.storyImages}>
        <div className={`${styles.photo} ${styles.storyPhotoMain}`}>
          <Image src="/images/about/movement-story.webp" alt={text.mainAlt} fill sizes="(max-width: 760px) 90vw, 42vw" />
        </div>
        <div className={`${styles.photo} ${styles.storyPhotoDetail}`}>
          <Image src="/images/about/movement-detail.webp" alt={text.detailAlt} fill sizes="(max-width: 760px) 62vw, 24vw" />
        </div>
      </div>
    </section>
  );
}
