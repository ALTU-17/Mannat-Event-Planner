"use client";

import Image from "next/image";
import Reveal from "./ui/Reveal";
import { Sparkle } from "./ui/Icons";

type Moment = {
  src: string;
  alt: string;
  title: string;
  tag: string;
  ratio?: string;
};

// Add real event photos here when they are ready, for example:
// { src: "/images/events/wedding-1.webp", alt: "A wedding setup by Mannat", title: "Wedding evening", tag: "Wedding" },
const MOMENTS: Moment[] = [];

export default function EventMoments() {
  const hasMoments = MOMENTS.length > 0;

  return (
    <section id="event-diary" className="event-moments section" aria-labelledby="event-moments-title">
      <div className="event-moments__bg" aria-hidden="true">
        <span className="event-moments__bg-word">Diary</span>
        <svg className="event-moments__arc" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="298" stroke="currentColor" strokeDasharray="2 9" />
          <circle cx="300" cy="300" r="234" stroke="currentColor" />
        </svg>
      </div>

      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__num">06</span>
                <span className="eyebrow__line" />
                <span>Event diary</span>
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="event-moments-title" className="section-title section-title--light">
                Real moments from our <em>real events.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="section-head__side-wrap">
            <p className="section-head__side">
              A rolling strip of photographs from the weddings, birthdays and special functions we
              have brought to life. Our first set of event photos is coming soon.
            </p>
          </Reveal>
        </div>

        {hasMoments ? (
          <div className="event-moments__rail" aria-label="Real moments from our events">
            <ul className="event-moments__track">
              {MOMENTS.map((moment) => (
                <li key={moment.src} className="event-moments__card">
                  <div className="event-moments__media" style={{ aspectRatio: moment.ratio ?? "4 / 3" }}>
                    <Image
                      src={moment.src}
                      alt={moment.alt}
                      fill
                      sizes="(max-width: 700px) 82vw, 32vw"
                      className="event-moments__img"
                    />
                  </div>
                  <div className="event-moments__caption">
                    <span className="event-moments__tag">{moment.tag}</span>
                    <span className="event-moments__title">{moment.title}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <Reveal y={24} amount={0.15}>
            <div className="event-moments__empty">
              <span className="event-moments__empty-icon" aria-hidden="true">
                <Sparkle />
              </span>
              <div className="event-moments__empty-copy">
                <p className="event-moments__empty-title">The frames are on their way.</p>
                <p className="event-moments__empty-text">
                  Real photos from our celebrations will scroll here soon.
                </p>
              </div>
              <span className="event-moments__empty-note" aria-hidden="true">
                Photo diary · Coming soon
              </span>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
