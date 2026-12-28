"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./ui/Reveal";
import CurtainsImage from "./ui/CurtainsImage";
import { ArrowUpRight, ChevronLeft, ChevronRight, CloseIcon, Sparkle } from "./ui/Icons";

const ITEMS = [
  {
    src: "/images/haldi-mehendi.webp",
    alt: "A haldi and mehendi setup with marigold curtains, emerald drapes and patterned seating",
    title: "Marigold mornings",
    tag: "Haldi & Mehendi",
    ratio: "3 / 4",
    curtains: true,
  },
  {
    src: "/images/catering-spread.webp",
    alt: "An overhead spread of Indian dishes in brass serveware on a dark table",
    title: "The feast",
    tag: "Catering",
    ratio: "4 / 3",
  },
  {
    src: "/images/birthday-soiree.webp",
    alt: "A birthday dessert table with a pistachio cake, macarons, roses and candles",
    title: "Cake, candles, cheer",
    tag: "Birthdays",
    ratio: "4 / 3",
  },
  {
    src: "/images/tablescape.webp",
    alt: "A long reception table with burgundy and marigold flowers under warm string lights",
    title: "Long tables, warm nights",
    tag: "Receptions",
    ratio: "4 / 3",
    curtains: true,
  },
  {
    src: "/images/hero-wedding.webp",
    alt: "A candlelit wedding mandap with marigold garlands and hanging fairy lights",
    title: "Under the mandap lights",
    tag: "Weddings",
    ratio: "3 / 4",
  },
  {
    src: "/images/live-counter.webp",
    alt: "A chef tossing a flaming pan of kebabs at a live catering counter",
    title: "Fire & flavour",
    tag: "Live Counters",
    ratio: "4 / 3",
  },
];

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const isOpen = index !== null;
  const current = index !== null ? ITEMS[index] : null;

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIndex(null);
      } else if (event.key === "ArrowRight") {
        setDirection(1);
        setIndex((value) => (value === null ? null : (value + 1) % ITEMS.length));
      } else if (event.key === "ArrowLeft") {
        setDirection(-1);
        setIndex((value) => (value === null ? null : (value - 1 + ITEMS.length) % ITEMS.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const go = (step: number) => {
    setDirection(step);
    setIndex((value) => (value === null ? null : (value + step + ITEMS.length) % ITEMS.length));
  };

  return (
    <section id="gallery" className="gallery section" aria-labelledby="gallery-title">
      <div className="gallery__bg" aria-hidden="true">
        <span className="gallery__bg-word">Moments</span>
      </div>

      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow--dark">
                <span className="eyebrow__num">05</span>
                <span className="eyebrow__line" />
                <span>Moments at Mannat</span>
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="gallery-title" className="section-title section-title--dark">
                A few of our <em>favourite frames.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="section-head__side-wrap">
            <p className="section-head__side section-head__side--dark">
              A glimpse of the colours, tables and little details we love to create. Hover the
              framed pictures for a closer look, or click to open the gallery.
            </p>
          </Reveal>
        </div>

        <div className="gallery__masonry">
          {ITEMS.map((item, i) => (
            <Reveal key={item.src} className="gallery-card" delay={(i % 3) * 0.06} y={30} amount={0.08}>
              <button
                type="button"
                className="gallery-card__btn"
                onClick={() => setIndex(i)}
                aria-label={`Open image: ${item.title} (${item.tag})`}
              >
                <div className="gallery-card__media" style={{ aspectRatio: item.ratio }}>
                  {item.curtains ? (
                    <div className="gallery-card__webgl">
                      <CurtainsImage
                        src={item.src}
                        alt={item.alt}
                        sizes="(max-width: 700px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      />
                    </div>
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 700px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      className="gallery-card__img"
                    />
                  )}
                  <span className="gallery-card__veil" aria-hidden="true" />
                  <span className="gallery-card__expand" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                  <span className="gallery-card__hint" aria-hidden="true">
                    <Sparkle /> View
                  </span>
                </div>
                <div className="gallery-card__caption">
                  <span className="gallery-card__tag">{item.tag}</span>
                  <span className="gallery-card__title">{item.title}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery viewer: ${current.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIndex(null)}
          >
            <div className="lightbox__top">
              <span className="lightbox__brand">
                Mannat <i>· Moments</i>
              </span>
              <span className="lightbox__count">
                {String((index ?? 0) + 1).padStart(2, "0")} <i>/ {String(ITEMS.length).padStart(2, "0")}</i>
              </span>
              <button
                type="button"
                className="lightbox__close"
                onClick={() => setIndex(null)}
                aria-label="Close gallery"
                autoFocus
              >
                <CloseIcon />
              </button>
            </div>

            <div className="lightbox__stage" onClick={(event) => event.stopPropagation()}>
              <button
                type="button"
                className="lightbox__nav"
                onClick={() => go(-1)}
                aria-label="Previous image"
              >
                <ChevronLeft />
              </button>

              <div className="lightbox__frame">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={current.src}
                    className="lightbox__slide"
                    initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="(max-width: 900px) 92vw, 85vw"
                      className="lightbox__img"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="lightbox__nav"
                onClick={() => go(1)}
                aria-label="Next image"
              >
                <ChevronRight />
              </button>
            </div>

            <div className="lightbox__caption" onClick={(event) => event.stopPropagation()}>
              <span className="lightbox__tag">{current.tag}</span>
              <span className="lightbox__title">{current.title}</span>
              <span className="lightbox__tip">Use ← → to browse · Esc to close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
