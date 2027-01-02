"use client";

import Image from "next/image";
import Reveal from "./ui/Reveal";
import RotatingBadge from "./ui/RotatingBadge";
import { Sparkle } from "./ui/Icons";
import { SITE } from "@/lib/site";
import { TextReveal } from "./unlumen-ui/primitives/text-reveal";

const PILLARS = [
  "Multi-cuisine catering",
  "Veg & non-veg full menu",
  "Live counters & service",
  "Event support on request",
];

export default function About() {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="about__bg" aria-hidden="true">
        <span className="about__bg-word">Wish</span>
        <svg className="about__bg-arc" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="298" stroke="currentColor" strokeDasharray="2 9" />
          <circle cx="300" cy="300" r="236" stroke="currentColor" />
        </svg>
      </div>

      <div className="container about__grid">
        <Reveal className="about__visual" y={40} amount={0.15}>
          <div className="about__main">
            <Image
              src="/images/haldi-mehendi.webp"
              alt="A haldi and mehendi setup with marigold curtains, emerald drapes and patterned seating"
              fill
              sizes="(max-width: 900px) 78vw, 34vw"
              className="about__img"
            />
            <div className="about__main-tint" aria-hidden="true" />
            <span className="about__vertical" aria-hidden="true">
              Haldi · Mehendi · Sangeet
            </span>
          </div>

          <div className="about__small">
            <Image
              src="/images/catering-spread.webp"
              alt="An overhead spread of Indian dishes in brass serveware on a dark table"
              fill
              sizes="(max-width: 900px) 44vw, 18vw"
              className="about__img"
            />
          </div>

          <div className="about__stamp">
            <RotatingBadge
              text="EST. 2025 ✦ AURANGABAD ✦ MANNAT ✦ "
              speed={28}
              center={<span className="about__stamp-m">M</span>}
            />
          </div>

          <Sparkle className="about__spark about__spark--a" />
          <Sparkle className="about__spark about__spark--b" />
          <span className="about__scribble" aria-hidden="true">
            made with heart
          </span>
        </Reveal>

        <div className="about__content">
          <Reveal>
            <p className="eyebrow eyebrow--dark">
              <span className="eyebrow__num">01</span>
              <span className="eyebrow__line" />
              <span>Our story</span>
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 id="about-title" className="section-title section-title--dark about__title">
              A wish, turned into <em>wonderful.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <TextReveal
              as="p"
              className="about__lead"
              text="At Mannat Event & Catering, food is the heart of every celebration. As a catering-first service in Aurangabad, we cook fresh, set the table and serve every dish with warmth and care."
              staggerDelay={0.014}
              duration={0.55}
              threshold={0.2}
            />
          </Reveal>

          <Reveal delay={0.14}>
            <p className="about__body">
              From starters and biryani to slow-cooked gravies, tandoori breads, chutneys and
              sweets, our kitchen builds the menu around your guests, your occasion and your
              budget. Behind the kitchen is our founder, Syed Sameer Ali, with 15+ years of
              experience across India — from Hyderabad and Mumbai to Pune, Delhi and Jaipur. He
              brought that experience to Aurangabad, and Mannat Catering launched in 2025 to serve
              gatherings of {SITE.minGuests} guests or more across Aurangabad, Maharashtra. We also
              help with venue, décor and event support when you need it.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="about__pillars" aria-label="What we bring to your event">
              {PILLARS.map((pillar) => (
                <li key={pillar}>
                  <Sparkle />
                  <span>{pillar}</span>
                </li>
              ))}
              <li>
                <Sparkle />
                <span>15+ yrs experience across India</span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="about__sign">
              <span className="about__sign-name">Mannat</span>
              <span className="about__sign-role">Catering &amp; Events · Since 2025</span>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container about__quote-wrap">
        <Reveal>
          <figure className="about__quote">
            <Sparkle className="about__quote-star" />
            <blockquote>
              “A <em>mannat</em> is a heartfelt wish. Ours is simple — that every guest leaves full,
              happy and already planning the next celebration.”
            </blockquote>
            <figcaption>From Mannat Event &amp; Catering</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
