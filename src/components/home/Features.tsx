"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { useRef, useState } from "react";
import { gsap, registerGsapPlugins, ScrollTrigger, useGSAP } from "@/lib/gsap";
import "./Features.css";

registerGsapPlugins();

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const featureContent = {
  en: {
    heading: "Designed for Everyday Wellbeing",
    regionLabel: "Anan Studio features",
    items: [
      {
        id: "small-groups",
        title: "Small Groups",
        description: "Personal attention in every session.",
        image: "/images/home/features/feature-01.webp",
        imageAlt: "A small group practicing together at Anan Studio",
      },
      {
        id: "beautiful-studio",
        title: "Beautiful Studio",
        description: "Calm interiors designed to inspire movement.",
        image: "/images/home/features/feature-02.webp",
        imageAlt: "The calm interior of Anan Studio",
      },
      {
        id: "expert-instructors",
        title: "Expert Instructors",
        description: "Certified teachers with years of experience.",
        image: "/images/home/features/feature-03.webp",
        imageAlt: "An Anan Studio instructor guiding a class",
      },
      {
        id: "flexible-schedule",
        title: "Flexible Schedule",
        description: "Morning, evening and weekend classes.",
        image: "/images/home/features/feature-04.webp",
        imageAlt: "Anan Studio classes in a welcoming studio space",
      },
    ],
  },
  ar: {
    heading: "مصمم للعافية اليومية",
    regionLabel: "مميزات أنان ستوديو",
    items: [
      {
        id: "small-groups",
        title: "مجموعات صغيرة",
        description: "اهتمام شخصي في كل حصة.",
        image: "/images/home/features/feature-01.webp",
        imageAlt: "مجموعة صغيرة تتدرب معًا في أنان ستوديو",
      },
      {
        id: "beautiful-studio",
        title: "استوديو جميل",
        description: "تصميم هادئ يلهم الحركة.",
        image: "/images/home/features/feature-02.webp",
        imageAlt: "التصميم الهادئ داخل أنان ستوديو",
      },
      {
        id: "expert-instructors",
        title: "مدربون خبراء",
        description: "مدربون معتمدون بخبرات تمتد لسنوات.",
        image: "/images/home/features/feature-03.webp",
        imageAlt: "مدرب في أنان ستوديو يوجه إحدى الحصص",
      },
      {
        id: "flexible-schedule",
        title: "جدول مرن",
        description: "حصص صباحية ومسائية وفي عطلة نهاية الأسبوع.",
        image: "/images/home/features/feature-04.webp",
        imageAlt: "حصص أنان ستوديو في مساحة ترحيبية",
      },
    ],
  },
} satisfies Record<"en" | "ar", { heading: string; regionLabel: string; items: FeatureItem[] }>;

export function Features() {
  const locale = useLocale();
  const language = locale === "ar" ? "ar" : "en";
  const isRtl = language === "ar";
  const content = featureContent[language];
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const clickNavigationRef = useRef(false);
  const scrollEndHandlerRef = useRef<(() => void) | null>(null);
  const scrollEndTimerRef = useRef<number | null>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = itemRefs.current.filter((item): item is HTMLButtonElement => item !== null);
    if (items.length === 0) return;

    const updateActiveFeature = (trigger: ScrollTrigger) => {
      if (clickNavigationRef.current) return;

      const nextIndex = Math.min(
        items.length - 1,
        Math.round(trigger.progress * (items.length - 1)),
      );
      setActiveIndex((currentIndex) => currentIndex === nextIndex ? currentIndex : nextIndex);
    };

    const media = gsap.matchMedia();
    const createTrigger = (options: gsap.plugins.ScrollTriggerInstanceVars) => {
      const trigger = ScrollTrigger.create({
        ...options,
        invalidateOnRefresh: true,
        onEnter: updateActiveFeature,
        onEnterBack: updateActiveFeature,
        onUpdate: updateActiveFeature,
        onRefresh: updateActiveFeature,
      });
      scrollTriggerRef.current = trigger;
      return () => {
        if (scrollTriggerRef.current === trigger) scrollTriggerRef.current = null;
        trigger.kill();
      };
    };

    media.add("(min-width: 761px)", () => createTrigger({
      trigger: section,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
      pin: section,
    }));

    media.add("(max-width: 760px)", () => createTrigger({
      trigger: items[0],
      start: "center 65%",
      endTrigger: items[items.length - 1],
      end: "center 80%",
    }));

    return () => {
      media.revert();
      clickNavigationRef.current = false;
      if (scrollEndHandlerRef.current) {
        window.removeEventListener("scrollend", scrollEndHandlerRef.current);
        scrollEndHandlerRef.current = null;
      }
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
        scrollEndTimerRef.current = null;
      }
    };
  }, { scope: sectionRef });

  function handleFeatureClick(index: number) {
    setActiveIndex(index);
    const item = itemRefs.current[index];
    if (!item) return;

    const trigger = scrollTriggerRef.current;
    const progress = index / Math.max(1, content.items.length - 1);
    const target = trigger
      ? trigger.start + progress * (trigger.end - trigger.start)
      : window.scrollY + item.getBoundingClientRect().top;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (scrollEndHandlerRef.current) {
      window.removeEventListener("scrollend", scrollEndHandlerRef.current);
    }
    if (scrollEndTimerRef.current !== null) {
      window.clearTimeout(scrollEndTimerRef.current);
      scrollEndTimerRef.current = null;
    }

    if (reduceMotion) {
      clickNavigationRef.current = false;
    } else {
      clickNavigationRef.current = true;
      const finishClickNavigation = () => {
        clickNavigationRef.current = false;
        scrollEndHandlerRef.current = null;
        if (scrollEndTimerRef.current !== null) {
          window.clearTimeout(scrollEndTimerRef.current);
          scrollEndTimerRef.current = null;
        }
        ScrollTrigger.update();
      };
      scrollEndHandlerRef.current = finishClickNavigation;
      window.addEventListener("scrollend", finishClickNavigation, { once: true });
      scrollEndTimerRef.current = window.setTimeout(finishClickNavigation, 2000);
    }

    window.scrollTo({ top: Math.max(0, target), behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <section
      ref={sectionRef}
      className="anan-features"
      dir={isRtl ? "rtl" : "ltr"}
      aria-label={content.regionLabel}
    >
      <div className="anan-features__layout">
        <h2 className="anan-features__heading">{content.heading}</h2>

        <div className="anan-features__list">
          {content.items.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => { itemRefs.current[index] = element; }}
              type="button"
              className={`anan-features__item${activeIndex === index ? " anan-features__item--active" : ""}`}
              aria-pressed={activeIndex === index}
              onClick={() => handleFeatureClick(index)}
            >
              <span className="anan-features__item-title">{item.title}</span>
              <span className="anan-features__item-description">{item.description}</span>
            </button>
          ))}
        </div>

        <aside className="anan-features__media" aria-label={content.items[activeIndex].title}>
          <div className="anan-features__frame">
            {content.items.map((item, index) => {
              const isActive = activeIndex === index;
              const stateClass = isActive ? "anan-features__photo--active" : "anan-features__photo--hidden";

              return (
                <div
                  key={item.id}
                  className={`anan-features__photo ${stateClass}`}
                  role={isActive ? "img" : undefined}
                  aria-label={isActive ? item.imageAlt : undefined}
                  aria-hidden={!isActive}
                >
                  <Image src={item.image} alt="" fill sizes="(max-width: 900px) 90vw, 48vw" />
                </div>
              );
            })}
            <span className="anan-features__edge" aria-hidden="true" />
          </div>
        </aside>
      </div>
    </section>
  );
}
