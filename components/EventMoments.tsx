"use client";

import Image from "next/image";
import Reveal from "./ui/Reveal";

type Moment = {
  src: string;
  alt: string;
  title: string;
  tag: string;
  ratio?: string;
};

const MOMENTS: Moment[] = [
  {
    src: "/images/starter-spread.webp",
    alt: "A long starter table with kebab platters, fruit carvings, salads and chutneys",
    title: "Starters, laid out in full",
    tag: "Starter table",
    ratio: "3 / 4",
  },
  {
    src: "/images/mutton-raan.webp",
    alt: "A whole slow-roasted mutton raan served on a stand at a function",
    title: "Whole Mutton, straight from the fire",
    tag: "Signature",
    ratio: "3 / 4",
  },
  {
    src: "/images/starter-table.webp",
    alt: "A starter table with kebab platters, chicken starters, a naan basket, curries and chutneys",
    title: "The starter table",
    tag: "Starters",
    ratio: "4 / 5",
  },
  {
    src: "/images/full-spread.webp",
    alt: "An overhead view of a full catering spread with biryani, curries, sweets and breads",
    title: "A full table, ready to serve",
    tag: "Full spread",
    ratio: "4 / 5",
  },
  {
    src: "/images/starter-bowls.webp",
    alt: "Rows of white serving bowls filled with chicken and other starters at a function",
    title: "Starters ready for the line",
    tag: "Starters",
    ratio: "3 / 4",
  },
  {
    src: "/images/team-briefing.webp",
    alt: "Syed Sameer Ali briefing the Mannat service team in yellow caps at an outdoor function",
    title: "Briefing before service",
    tag: "Behind the scenes",
    ratio: "1 / 1",
  },
];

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
              Real photos and clips from the functions we cook for — starters on the table, live
              counters, our team and full spreads served with warmth.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} y={26} className="event-moments__video-wrap">
          <div className="event-moments__video">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/live-counter-poster.webp"
              aria-label="Video of a Mannat live counter setup"
            >
              <source src="/videos/live-counter.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="event-moments__caption event-moments__caption--video">
              <span className="event-moments__tag">Live counter</span>
              <span className="event-moments__title">Our live counter, ready for service</span>
            </div>
          </div>

          <div className="event-moments__reels">
            <figure className="event-moments__reel">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/event-team-lineup-poster.webp"
                aria-label="Video of the Mannat team lined up at an outdoor evening function"
              >
                <source src="/videos/event-team-lineup.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <figcaption className="event-moments__caption event-moments__caption--reel">
                <span className="event-moments__tag">Outdoor function</span>
                <span className="event-moments__title">Team line-up at an evening event</span>
              </figcaption>
            </figure>

            <figure className="event-moments__reel">
              <video
                controls
                playsInline
                loop
                preload="metadata"
                poster="/images/hall-team-briefing-poster.webp"
                aria-label="Video of the Mannat service team briefing at a banquet hall"
              >
                <source src="/videos/hall-team-briefing.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <figcaption className="event-moments__caption event-moments__caption--reel">
                <span className="event-moments__tag">Our team</span>
                <span className="event-moments__title">Briefing at the banquet hall</span>
              </figcaption>
            </figure>
          </div>
        </Reveal>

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
        ) : null}
      </div>
    </section>
  );
}
