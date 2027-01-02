"use client";

import Image from "next/image";
import Reveal from "./ui/Reveal";
import { Sparkle } from "./ui/Icons";

export default function Founder() {
  return (
    <section id="founder" className="founder section section--green" aria-labelledby="founder-title">
      <div className="founder__bg" aria-hidden="true">
        <span className="founder__bg-word">Syed Sameer</span>
        <svg className="founder__bg-arc" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="298" stroke="currentColor" strokeDasharray="2 9" />
          <circle cx="300" cy="300" r="232" stroke="currentColor" />
        </svg>
      </div>

      <div className="container founder__grid">
        <Reveal className="founder__visual" y={40} amount={0.15}>
          <figure className="founder__frame">
            <Image
              src="/images/founder-sameer.webp"
              alt="Syed Sameer Ali, Founder and Managing Director of Mannat Event & Catering with 15+ years of experience, writing at his desk below the Mannat Event & Catering wall logo"
              fill
              sizes="(max-width: 900px) 86vw, 40vw"
              className="founder__img"
            />
            <div className="founder__tint" aria-hidden="true" />
          </figure>

          <div className="founder__plate" aria-hidden="true">
            <span className="founder__plate-label">Est.</span>
            <span className="founder__plate-year">2025</span>
            <span className="founder__plate-city">Aurangabad</span>
          </div>

          <Sparkle className="founder__spark founder__spark--a" />
          <Sparkle className="founder__spark founder__spark--b" />
        </Reveal>

        <div className="founder__content">
          <Reveal>
            <p className="eyebrow eyebrow--light founder__eyebrow">
              <span className="eyebrow__line" />
              <span>Meet the founder</span>
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="founder__badges">
              <p className="founder__role">Founder &amp; Managing Director</p>
              <p className="founder__exp">15+ yrs exp</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 id="founder-title" className="founder__name">
              Syed Sameer <em>Ali</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="founder__lead">
              To Syed Sameer, every function is a <em>wish</em> someone has carried close — and it
              deserves to be looked after like one.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="founder__body">
              Syed Sameer Ali founded Mannat Event &amp; Catering in 2025 with a simple thought:
              families should be free to enjoy their own celebrations, not worry about them. His
              event and catering journey
              started more than 15 years ago. Across cities all over India — including Hyderabad,
              Mumbai, Pune, Delhi, Jaipur, Lucknow and Nagpur — he has worked on hundreds of
              functions, from small family gatherings to big weddings. In every city he learned how
              different families celebrate and what it takes to run a function smoothly. He then
              brought that experience to CSN (Aurangabad), launching Mannat with one clear promise — bring
              planning, cooking, décor and hospitality under one roof, and treat every function as
              if it were a celebration at home. From weddings and birthdays to intimate special
              events, he stays close to the details that matter: the flavour of the food, the
              comfort of the guests, the timing of each course and the warmth of the welcome. For
              him, a successful event is one where the host can finally sit back, relax and watch
              their people smile.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="founder__sign">
              <span className="founder__sign-name">Syed Sameer Ali</span>
              <span className="founder__sign-role">
                Mannat Event &amp; Catering · CSN (Aurangabad) · 15+ yrs exp
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
