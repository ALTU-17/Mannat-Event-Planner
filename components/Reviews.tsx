"use client";

import { useState } from "react";
import Reveal from "./ui/Reveal";
import { SITE } from "@/lib/site";
import {
  ArrowUpRight,
  InstagramIcon,
  PinIcon,
  Sparkle,
  StarIcon,
  WhatsAppIcon,
} from "./ui/Icons";

const HINTS: Record<number, string> = {
  0: "Tap a star and tell us how your event felt.",
  1: "We are sorry it did not feel right. Please tell us what we can improve.",
  2: "Thank you for being honest. Tell us where we fell short.",
  3: "Thank you. Tell us what would have made the experience better.",
  4: "Glad you liked it. Tell us what would have made it a five-star evening.",
  5: "Wonderful. Share your words on WhatsApp or Google so other families can find us.",
};

export default function Reviews() {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const shown = hovered || rating;

  const message =
    rating > 0
      ? `Hi Mannat Event & Catering, I would like to share my review. My rating: ${rating}/5. Here is my experience: `
      : "Hi Mannat Event & Catering, I would like to share my review of my event. Here is my experience: ";
  const whatsappReview = `https://wa.me/918421222135?text=${encodeURIComponent(message)}`;

  return (
    <section id="reviews" className="reviews section" aria-labelledby="reviews-title">
      <div className="reviews__bg" aria-hidden="true">
        <span className="reviews__bg-word">Guest book</span>
        <svg className="reviews__bg-arc" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="298" stroke="currentColor" strokeDasharray="2 9" />
          <circle cx="300" cy="300" r="234" stroke="currentColor" />
        </svg>
      </div>

      <div className="container">
        <div className="section-head reviews__head">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow--dark">
                <span className="eyebrow__num">08</span>
                <span className="eyebrow__line" />
                <span>Guest book</span>
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="reviews-title" className="section-title reviews__title">
                The guest book is <em>open.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="section-head__side-wrap">
            <p className="section-head__side section-head__side--dark">
              Hosted a celebration with Mannat? Tell us how the food, service and evening felt.
              Your words help another family find their caterer.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} y={30} amount={0.12} className="reviews__book">
          <div className="reviews__page reviews__page--left">
            <span className="reviews__label">
              <Sparkle /> Mannat · Guest book
            </span>
            <p className="reviews__quote">
              Every function is a <em>wish.</em> Tell us how we looked after yours.
            </p>
            <div className="reviews__left-foot">
              <div className="reviews__seal" aria-hidden="true">
                <svg className="reviews__seal-disc" viewBox="0 0 100 100">
                  <defs>
                    <path
                      id="reviews-seal-arc"
                      d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <circle className="reviews__seal-ring" cx="50" cy="50" r="47" />
                  <text className="reviews__seal-text">
                    <textPath href="#reviews-seal-arc" startOffset="0">
                      MANNAT · GUEST BOOK · AURANGABAD ·
                    </textPath>
                  </text>
                </svg>
                <Sparkle />
              </div>
              <div className="reviews__left-copy">
                <span className="reviews__left-kicker">With gratitude</span>
                <span className="reviews__left-text">
                  Est. 2025 · Aurangabad
                  <br />
                  Catering for {SITE.minGuests} guests or more
                </span>
              </div>
            </div>
          </div>

          <div className="reviews__page reviews__page--right">
            <p className="reviews__prompt">How was your experience?</p>

            <div
              className="reviews__stars"
              role="group"
              aria-label="Rate your experience from 1 to 5 stars"
              onMouseLeave={() => setHovered(0)}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`reviews__star${n <= shown ? " is-active" : ""}`}
                  aria-label={`Rate ${n} out of 5 stars`}
                  aria-pressed={rating === n}
                  onClick={() => setRating(n)}
                  onMouseEnter={() => setHovered(n)}
                >
                  <StarIcon />
                </button>
              ))}
              <span className="reviews__score" aria-hidden="true">
                {shown > 0 ? `${shown} / 5` : "Tap to rate"}
              </span>
            </div>

            <p className="reviews__hint" aria-live="polite">
              {HINTS[shown || 0]}
            </p>

            <div className="reviews__actions">
              <a
                className="btn btn--wine"
                href={whatsappReview}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>Share review on WhatsApp</span>
                <ArrowUpRight />
              </a>
              <a
                className="btn btn--gold"
                href={SITE.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PinIcon />
                <span>Review on Google</span>
                <ArrowUpRight />
              </a>
            </div>

            <p className="reviews__note">
              WhatsApp opens with your rating filled in. You can edit the message before you send
              it.
            </p>

            <div className="reviews__alt">
              <span>Prefer a DM?</span>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                {SITE.instagramHandle}
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
