"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import Swiper from "swiper";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import type { ImageData } from "@/components/ui";
import { asset, cx } from "@/lib/cx";

type Props = {
  id: string;
  className?: string;
  images: ImageData[];
  /** Slides shown on desktop. Tablets show 2, phones 1. */
  slides: number;
  gap: number;
  delay: number;
  navigation: "arrows" | "dots";
};

export default function Carousel({ id, className, images, slides, gap, delay, navigation }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const dots = useRef<HTMLDivElement>(null);
  const arrows = navigation === "arrows";
  // An endless loop needs more slides than are visible at once.
  const items = images.length > slides ? images : [...images, ...images];

  useEffect(() => {
    const swiper = new Swiper(root.current!, {
      modules: [A11y, Autoplay, Navigation, Pagination],
      loop: true,
      speed: 500,
      slidesPerView: 1,
      spaceBetween: gap,
      autoplay: { delay, disableOnInteraction: true, pauseOnMouseEnter: true },
      breakpoints: { 768: { slidesPerView: 2, slidesPerGroup: 1 }, 1025: { slidesPerView: slides, slidesPerGroup: 1 } },
      ...(arrows
        ? { navigation: { prevEl: prev.current, nextEl: next.current } }
        : { pagination: { el: dots.current, type: "bullets", clickable: true } }),
    });
    return () => {
      swiper.destroy(true, true);
    };
  }, [arrows, delay, gap, slides]);

  return (
    <div className={cx("elementor-element", `elementor-element-${id}`, "elementor-widget", "elementor-widget-image-carousel", className)}>
      <div className="elementor-widget-container">
        <div
          ref={root}
          className="elementor-image-carousel-wrapper swiper"
          dir="ltr"
          role="region"
          aria-roledescription="carousel"
          style={{ "--slides": slides } as CSSProperties}
        >
          <div className="elementor-image-carousel swiper-wrapper">
            {items.map((image, i) => (
              <div
                key={i}
                className="swiper-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${(i % images.length) + 1} / ${images.length}`}
              >
                <figure className="swiper-slide-inner">
                  <img className="swiper-slide-image" src={asset(image.src)} width={image.width} height={image.height} alt="" />
                </figure>
              </div>
            ))}
          </div>
          {arrows ? (
            <>
              <div ref={prev} className="elementor-swiper-button elementor-swiper-button-prev" role="button" tabIndex={0}>
                <i aria-hidden="true" className="eicon-chevron-left" />
              </div>
              <div ref={next} className="elementor-swiper-button elementor-swiper-button-next" role="button" tabIndex={0}>
                <i aria-hidden="true" className="eicon-chevron-right" />
              </div>
            </>
          ) : (
            <div ref={dots} className="swiper-pagination" />
          )}
        </div>
      </div>
    </div>
  );
}
