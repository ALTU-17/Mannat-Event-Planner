"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./ui/Reveal";
import { ArrowUpRight, Sparkle } from "./ui/Icons";

const SERVICES = [
  {
    id: "weddings",
    title: "Weddings & Sangeet",
    caption: "Haldi to vidaai, beautifully handled",
    description:
      "From the haldi and mehendi to the sangeet and the vidaai, we plan every ritual with care and a clear timeline. You focus on the moments; we keep the whole day moving.",
    tags: ["Haldi & Mehendi", "Sangeet", "Wedding day"],
    image: "/images/hero-wedding.webp",
    alt: "A candlelit wedding mandap with marigold garlands and hanging lights",
  },
  {
    id: "birthdays",
    title: "Birthdays & Milestones",
    caption: "Cakes, candles and all your people",
    description:
      "First birthdays, sweet sixteens, big thirtieths and anniversaries. We design parties with your kind of cake, colours and music — then take care of every detail.",
    tags: ["Theme décor", "Cakes & desserts", "Family parties"],
    image: "/images/birthday-soiree.webp",
    alt: "A birthday dessert table with a pistachio cake, macarons, roses and candles",
  },
  {
    id: "catering",
    title: "Catering & Live Counters",
    caption: "All parties & events catering",
    description:
      "Multi-cuisine menus, generous portions and live counters that steal the show. From chaat and tandoor to pasta, mocktails and desserts, we cook fresh and serve with warmth.",
    tags: ["All parties & events", "Live counters", "Food & drink supply"],
    image: "/images/live-counter.webp",
    alt: "A chef tossing a flaming pan of kebabs at a live catering counter",
  },
  {
    id: "decor",
    title: "Décor & Styling",
    caption: "Every corner, styled with intention",
    description:
      "Florals, drapes, lighting and tablescapes that match your story and your palette. Tell us the mood — marigold-bright, midnight-royal or soft and minimal — and we build it.",
    tags: ["Florals & drapes", "Lighting", "Tablescapes"],
    image: "/images/haldi-mehendi.webp",
    alt: "A haldi and mehendi setup with marigold curtains and emerald drapes",
  },
  {
    id: "venue",
    title: "Venue & Special Events",
    caption: "The right space, the right flow",
    description:
      "Need help finding a venue or planning a corporate soirée, engagement or farewell? We help you choose the right space and manage layouts, vendors and timings on the day.",
    tags: ["Venue support", "Corporate & private", "On-day management"],
    image: "/images/tablescape.webp",
    alt: "A long reception table with burgundy and marigold flowers under warm string lights",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];

  return (
    <section id="services" className="services section section--dark" aria-labelledby="services-title">
      <div className="services__bg" aria-hidden="true">
        <div className="services__glow" />
        <span className="services__watermark">Curate</span>
      </div>

      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__num">02</span>
                <span className="eyebrow__line" />
                <span>What we curate</span>
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="services-title" className="section-title section-title--light">
                One team. <em>Every detail.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="section-head__side-wrap">
            <p className="section-head__side">
              However you celebrate, we bring the whole picture together — the plan, the plate, the
              petals and the people.
            </p>
          </Reveal>
        </div>

        <div className="services__layout">
          <div className="services__list">
            {SERVICES.map((service, i) => {
              const isActive = active === i;
              return (
                <Reveal key={service.id} delay={i * 0.05} y={22} amount={0.1}>
                  <div className={`service ${isActive ? "is-active" : ""}`}>
                    <button
                      type="button"
                      className="service__trigger"
                      aria-expanded={isActive}
                      aria-controls="service-detail"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                    >
                      <span className="service__num">0{i + 1}</span>
                      <span className="service__name">{service.title}</span>
                      <span className="service__arrow">
                        <ArrowUpRight />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id="service-detail"
                          className="service__body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="service__body-inner">
                            <p>{service.description}</p>
                            <div className="service__tags">
                              {service.tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="services__stage" delay={0.12} y={34} amount={0.1}>
            <div className="services__frame">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.id}
                  className="services__image"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src={current.image}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 900px) 92vw, 44vw"
                    className="services__img"
                  />
                  <div className="services__shade" />
                  <div className="services__caption">
                    <span className="services__caption-num">
                      0{active + 1} <i>/ 05</i>
                    </span>
                    <span className="services__caption-name">{current.caption}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              <span className="services__corner services__corner--tl" aria-hidden="true" />
              <span className="services__corner services__corner--br" aria-hidden="true" />
              <span className="services__chip" aria-hidden="true">
                <Sparkle /> Mannat signature
              </span>
            </div>
            <p className="services__hint">
              <span className="services__hint-dot" aria-hidden="true" />
              Hover or tap a service to explore
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
