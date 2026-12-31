"use client";

import Reveal from "./ui/Reveal";
import { ArrowUpRight, Sparkle } from "./ui/Icons";
import { SITE } from "@/lib/site";

export default function Method() {
  return (
    <section id="experience" className="method section" aria-labelledby="method-title">
      <div className="method__bg" aria-hidden="true">
        <svg className="method__path" viewBox="0 0 1200 380" fill="none" preserveAspectRatio="none">
          <path d="M60 300 C260 80 420 330 610 190 C790 60 960 280 1140 80" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 10" strokeLinecap="round" />
        </svg>
      </div>

      <div className="container">
        <div className="method__top">
          <Reveal>
            <p className="eyebrow eyebrow--dark">
              <span className="eyebrow__num">03</span>
              <span className="eyebrow__line" />
              <span>The Mannat way</span>
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="method-title" className="section-title section-title--dark method__title">
              From first “yes” to the <em>last bite.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="method__intro">
              We keep it simple for you and meticulous behind the scenes. Here is how your
              celebration comes together — calm, clear and full of flavour.
            </p>
          </Reveal>
        </div>

        <div className="method__steps">
          <Reveal className="method-step method-step--cream" delay={0.05}>
            <div className="method-step__head">
              <span className="method-step__num">01</span>
              <span className="method-step__icon">
                <Sparkle />
              </span>
            </div>
            <h3 className="method-step__title">Tell us your wish</h3>
            <p className="method-step__text">
              Share your date, guest count and menu choices. Mannat Catering serves {SITE.minGuests}{' '}
              guests or more, and we build the menu around your people, your traditions and your
              budget.
            </p>
            <span className="method-step__ghost" aria-hidden="true">
              01
            </span>
          </Reveal>

          <Reveal className="method-step method-step--wine" delay={0.12}>
            <div className="method-step__head">
              <span className="method-step__num">02</span>
              <span className="method-step__icon">
                <Sparkle />
              </span>
            </div>
            <h3 className="method-step__title">We set the table</h3>
            <p className="method-step__text">
              From choosing dishes to planning counters, service and timings, one team coordinates
              every part of the food and setup — and keeps you updated without flooding your
              phone.
            </p>
            <span className="method-step__ghost" aria-hidden="true">
              02
            </span>
          </Reveal>

          <Reveal className="method-step method-step--saffron" delay={0.19}>
            <div className="method-step__head">
              <span className="method-step__num">03</span>
              <span className="method-step__icon">
                <Sparkle />
              </span>
            </div>
            <h3 className="method-step__title">You feast. We handle the rest.</h3>
            <p className="method-step__text">
              On the day, we run the show quietly in the background — welcoming guests, refilling
              plates and keeping the timeline — while you make memories.
            </p>
            <span className="method-step__ghost" aria-hidden="true">
              03
            </span>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="method__banner">
            <p>
              <span>You celebrate.</span>
              <em>We cater.</em>
            </p>
            <a href="#visit" className="btn btn--wine">
              <span>Plan your menu</span>
              <ArrowUpRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
