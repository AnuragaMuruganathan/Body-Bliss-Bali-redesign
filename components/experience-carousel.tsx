"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { ResponsiveImage } from "@/components/responsive-image";
import { experiences, whatsappUrl } from "@/lib/site-data";

export function ExperienceCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const updateIndex = () => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        const center = scroller.scrollLeft + scroller.clientWidth / 2;
        const cards = Array.from(scroller.children) as HTMLElement[];
        let nearest = 0;
        let distance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const cardCenter = card.offsetLeft + card.clientWidth / 2;
          const nextDistance = Math.abs(center - cardCenter);
          if (nextDistance < distance) {
            distance = nextDistance;
            nearest = index;
          }
        });

        setCurrentIndex((previous) =>
          previous === nearest ? previous : nearest,
        );
      });
    };

    updateIndex();
    scroller.addEventListener("scroll", updateIndex, { passive: true });
    window.addEventListener("resize", updateIndex);

    return () => {
      cancelAnimationFrame(frameRef.current);
      scroller.removeEventListener("scroll", updateIndex);
      window.removeEventListener("resize", updateIndex);
    };
  }, []);

  const scrollToExperience = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const boundedIndex = Math.max(0, Math.min(index, experiences.length - 1));
    const card = scroller.children[boundedIndex] as HTMLElement | undefined;
    if (!card) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const left =
      card.offsetLeft - scroller.clientWidth / 2 + card.clientWidth / 2;

    scroller.scrollTo({
      left,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      className="experience-region"
      role="region"
      aria-roledescription="carousel"
      aria-label="Pilates experiences"
    >
      <p className="carousel-hint">Swipe or use the arrows to explore</p>
      <div
        className="experience-grid"
        id="experience-carousel"
        ref={scrollerRef}
        tabIndex={0}
        role="group"
        aria-label="Scrollable experiences. Use the left and right arrow keys."
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollToExperience(currentIndex - 1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollToExperience(currentIndex + 1);
          }
        }}
      >
        {experiences.map((experience) => (
          <article className="experience-card" key={experience.name}>
            <div className="experience-image">
              <ResponsiveImage
                name={experience.image}
                alt={experience.alt}
                sizes="(max-width: 460px) 86vw, (max-width: 760px) 390px, (max-width: 1100px) 31vw, 430px"
              />
            </div>
            <div className="experience-content">
              <p className="experience-meta">{experience.category}</p>
              <h3>{experience.name}</h3>
              <p>{experience.description}</p>
              <a
                href={whatsappUrl(experience.name)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Enquire about ${experience.name} on WhatsApp`}
              >
                Enquire now
                <ArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="carousel-controls" aria-label="Carousel controls">
        <button
          type="button"
          aria-label="Previous experience"
          aria-controls="experience-carousel"
          disabled={currentIndex === 0}
          onClick={() => scrollToExperience(currentIndex - 1)}
        >
          <ArrowLeft />
        </button>
        <button
          type="button"
          aria-label="Next experience"
          aria-controls="experience-carousel"
          disabled={currentIndex === experiences.length - 1}
          onClick={() => scrollToExperience(currentIndex + 1)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
