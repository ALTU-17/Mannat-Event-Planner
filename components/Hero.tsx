"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import RotatingBadge from "./ui/RotatingBadge";
import { ArrowDown, ArrowUpRight, Sparkle } from "./ui/Icons";
import { SITE } from "@/lib/site";

type HeroProps = {
  ready: boolean;
};

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero({ ready }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
  };

  const rise: Variants = {
    hidden: { y: reduce ? "0%" : "118%" },
    show: { y: "0%", transition: { duration: reduce ? 0.4 : 1.05, ease: EASE } },
  };

  const fade: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.4 : 0.95, ease: EASE } },
  };

  return (
    <section id="top" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
        <div className="hero__jaali" />
        <span className="hero__watermark">Mannat</span>
        <svg className="hero__arc hero__arc--one" viewBox="0 0 700 700" fill="none">
          <circle cx="350" cy="350" r="348" stroke="currentColor" strokeDasharray="2 10" />
          <circle cx="350" cy="350" r="290" stroke="currentColor" />
        </svg>
        <svg className="hero__arc hero__arc--two" viewBox="0 0 420 420" fill="none">
          <circle cx="210" cy="210" r="208" stroke="currentColor" strokeDasharray="1 8" />
        </svg>
      </div>

      <div className="container hero__inner">
        <motion.div className="hero__copy" style={{ y: reduce ? 0 : copyY }} variants={container} initial="hidden" animate={ready ? "show" : "hidden"}>
          <motion.p className="eyebrow eyebrow--light hero__eyebrow" variants={fade}>
            <span className="eyebrow__dot" />
            {/* <span>Mannat Event &amp; Catering</span> */}
            {/* <span className="eyebrow__line" /> */}
            <span>CSN (Aurangabad)</span>
          </motion.p>

          <h1 id="hero-title" className="hero__title">
            <span className="line-mask">
              <motion.span className="hero__line" variants={rise}>
                Making every
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span className="hero__line hero__line--italic" variants={rise}>
                occasion
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span className="hero__line" variants={rise}>
                memorable<span className="hero__dot">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p className="hero__lede" variants={fade}>
            All parties &amp; events catering — from weddings and birthdays to special functions.
            Mannat Catering cooks fresh, sets the table and serves with warmth, so you can simply
            enjoy your celebration.
          </motion.p>

          <motion.div className="hero__actions" variants={fade}>
            <a href="#visit" className="btn btn--gold">
              <span>Get a catering quote</span>
              <ArrowUpRight />
            </a>
            <a href="#menu" className="btn btn--ghost">
              <span>Explore the menu</span>
              <ArrowDown />
            </a>
          </motion.div>

          <motion.div className="hero__tags" variants={fade}>
            <span>Weddings</span>
            <Sparkle />
            <span>Birthdays</span>
            <Sparkle />
            <span>Special Events</span>
            <Sparkle />
            <span>Catering</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: reduce ? 0 : 46, scale: reduce ? 1 : 0.96 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 46, scale: 0.96 }}
          transition={{ duration: reduce ? 0.4 : 1.25, delay: reduce ? 0 : 0.38, ease: EASE }}
        >
          <div className="hero__arch-wrap">
            <div className="hero__arch-offset" aria-hidden="true" />
            <div className="hero__arch">
              <motion.div className="hero__arch-inner" style={reduce ? undefined : { y: imageY, scale: imageScale }}>
                <Image
                  src="/images/full-spread.webp"
                  alt="An overhead view of a full catering table with biryani, starters, curries, breads and sweets"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 900px) 88vw, (max-width: 1300px) 42vw, 480px"
                  className="hero__img"
                />
                <div className="hero__arch-tint" />
              </motion.div>
            </div>
            <div className="hero__arch-frame" aria-hidden="true" />

            <motion.div
              className="hero__badge"
              initial={{ opacity: 0, scale: 0.7, rotate: -30 }}
              animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.7, rotate: -30 }}
              transition={{ duration: reduce ? 0.4 : 1, delay: reduce ? 0 : 0.95, ease: EASE }}
            >
              <RotatingBadge text="WEDDINGS ✦ BIRTHDAYS ✦ ALL EVENTS ✦ " speed={22} />
            </motion.div>

            <motion.div
              className="hero__note"
              initial={{ opacity: 0, y: reduce ? 0 : 26 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
              transition={{ duration: reduce ? 0.4 : 0.9, delay: reduce ? 0 : 1.05, ease: EASE }}
            >
              <span className="hero__note-icon">
                <Sparkle />
              </span>
              <span className="hero__note-copy">
                <strong>Catering, done with heart.</strong>
                <span>Menu · Cooking · Service</span>
              </span>
            </motion.div>

            <motion.div
              className="hero__exp"
              initial={{ opacity: 0, y: reduce ? 0 : 26 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
              transition={{ duration: reduce ? 0.4 : 0.9, delay: reduce ? 0 : 1.15, ease: EASE }}
            >
              <span className="hero__exp-value">15+</span>
              <span className="hero__exp-copy">
                <strong>Yrs experience</strong>
                <span>Across India</span>
              </span>
            </motion.div>

            <span className="hero__side-label" aria-hidden="true">
              Est. 2025 — Aurangabad
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div className="container hero__foot" variants={container} initial="hidden" animate={ready ? "show" : "hidden"}>
        <div className="hero__facts">
          <motion.div className="fact" variants={fade}>
            <span className="fact__value">15+</span>
            <span className="fact__label">
              Years of experience
              <br />
              across India
            </span>
          </motion.div>
          <span className="fact__rule" aria-hidden="true" />
          <motion.div className="fact" variants={fade}>
            <span className="fact__value">2025</span>
            <span className="fact__label">
              Launched with love
              <br />
              in Aurangabad
            </span>
          </motion.div>
          <span className="fact__rule" aria-hidden="true" />
          <motion.div className="fact" variants={fade}>
            <span className="fact__value">{SITE.minGuests}+</span>
            <span className="fact__label">
              Minimum guests
              <br />
              for Mannat Catering
            </span>
          </motion.div>
          <span className="fact__rule" aria-hidden="true" />
          <motion.div className="fact" variants={fade}>
            <span className="fact__value">Mon–Sat</span>
            <span className="fact__label">
              {SITE.hours}
              <br />
              Closed on Friday
            </span>
          </motion.div>
        </div>

        <motion.a href="#about" className="hero__scroll" variants={fade} aria-label="Scroll down to our story">
          <span className="hero__scroll-track" aria-hidden="true">
            <span className="hero__scroll-thumb" />
          </span>
          <span>Scroll to discover</span>
        </motion.a>
      </motion.div>

      <span className="hero__spark hero__spark--one" aria-hidden="true">
        <Sparkle />
      </span>
      <span className="hero__spark hero__spark--two" aria-hidden="true">
        <Sparkle />
      </span>
    </section>
  );
}
