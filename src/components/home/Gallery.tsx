"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { useRef } from "react";
import { gsap, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import "./Gallery.css";

registerGsapPlugins();

export interface GalleryImage {
  src: string;
  alt?: string;
}

const defaultImages: GalleryImage[] = [
  {
    src: "/images/gallery/gallery-01.avif",
    alt: "A peaceful Anan Studio interior",
  },
  {
    src: "/images/gallery/gallery-02.avif",
    alt: "A mindful movement class at Anan Studio",
  },
  {
    src: "/images/gallery/gallery-03.avif",
    alt: "A quiet wellness space at Anan Studio",
  },
  {
    src: "/images/gallery/gallery-04.webp",
    alt: "A Pilates practice at Anan Studio",
  },
];

export function Gallery({
  images = defaultImages,
}: {
  images?: readonly GalleryImage[];
}) {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const imageRefs = useRef<Array<HTMLDivElement | null>>([]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track || images.length < 2) return;

      const media = gsap.matchMedia();
      const buildGalleryTimeline = () => {
        const slides = slideRefs.current
          .slice(0, images.length)
          .filter((slide): slide is HTMLDivElement => slide !== null);
        const imagePanels = imageRefs.current
          .slice(0, images.length)
          .filter((panel): panel is HTMLDivElement => panel !== null);
        if (slides.length < 2 || imagePanels.length !== slides.length) return;

        const direction = isRtl ? 1 : -1;
        const panelStep = () => {
          return slides[0].getBoundingClientRect().width;
        };

        gsap.set(track, { x: 0 });
        imagePanels.forEach((panel, index) => {
          gsap.set(
            panel,
            index === 0
              ? { yPercent: 0, height: "100%", "--gallery-overlay-opacity": 0 }
              : {
                  yPercent: 12,
                  height: "76%",
                  "--gallery-overlay-opacity": 0.46,
                },
          );
        });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${panelStep() * (slides.length - 1)}`,
            pin: section,
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        for (let index = 0; index < slides.length - 1; index += 1) {
          timeline.to(
            track,
            {
              x: () => direction * panelStep() * (index + 1),
              duration: 1,
            },
            index,
          );
          timeline.to(
            imagePanels[index + 1],
            {
              yPercent: 0,
              height: "100%",
              "--gallery-overlay-opacity": 0,
              duration: 1,
            },
            index,
          );
        }

        return () => timeline.scrollTrigger?.kill();
      };

      media.add(
        "(min-width: 701px) and (prefers-reduced-motion: no-preference)",
        buildGalleryTimeline,
      );
      media.add(
        "(max-width: 700px) and (prefers-reduced-motion: no-preference)",
        buildGalleryTimeline,
      );

      return () => media.revert();
    },
    { scope: sectionRef, dependencies: [images, isRtl], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      className="anan-gallery"
      dir={isRtl ? "rtl" : "ltr"}
      aria-label={isRtl ? "معرض أنان ستوديو" : "Anan Studio gallery"}
    >
      <div
        ref={viewportRef}
        className="anan-gallery__viewport"
        aria-label={
          isRtl ? "مرر لاستكشاف الصور" : "Scroll to explore the gallery"
        }
        tabIndex={0}
      >
        <div ref={trackRef} className="anan-gallery__track">
          {images.map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              ref={(element) => {
                slideRefs.current[index] = element;
              }}
              className="anan-gallery__slide"
              role="group"
              aria-label={
                isRtl
                  ? `الصورة ${index + 1} من ${images.length}: ${image.alt ?? "معرض أنان ستوديو"}`
                  : `Image ${index + 1} of ${images.length}: ${image.alt ?? "Anan Studio gallery"}`
              }
            >
              <div
                ref={(element) => {
                  imageRefs.current[index] = element;
                }}
                className="anan-gallery__image-panel"
              >
                <Image
                  src={image.src}
                  alt={
                    image.alt ??
                    (isRtl
                      ? "صورة من أنان ستوديو"
                      : "Anan Studio gallery image")
                  }
                  fill
                  sizes="(max-width: 700px) 90vw, 82vw"
                  loading="eager"
                  draggable={false}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
