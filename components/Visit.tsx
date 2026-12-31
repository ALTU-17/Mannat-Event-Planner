"use client";

import Image from "next/image";
import Reveal from "./ui/Reveal";
import HoursList from "./HoursList";
import { SITE } from "@/lib/site";
import {
  ArrowUpRight,
  ClockIcon,
  InstagramIcon,
  PhoneIcon,
  PinIcon,
  Sparkle,
  WhatsAppIcon,
} from "./ui/Icons";

export default function Visit() {
  return (
    <section id="visit" className="visit section section--dark" aria-labelledby="visit-title">
      <div className="visit__bg" aria-hidden="true">
        <div className="visit__glow" />
        <span className="visit__watermark">Hello</span>
        <svg className="visit__arc" viewBox="0 0 900 900" fill="none">
          <circle cx="450" cy="450" r="448" stroke="currentColor" strokeDasharray="2 11" />
          <circle cx="450" cy="450" r="372" stroke="currentColor" />
        </svg>
      </div>

      <div className="container visit__grid">
        <div className="visit__copy">
          <Reveal>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__num">07</span>
              <span className="eyebrow__line" />
              <span>Say hello</span>
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 id="visit-title" className="section-title section-title--light visit__title">
              Your celebration starts with a <em>hello.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="visit__lede">
              Tell us your date, guest count and menu choices. We will take care of the food and
              service — from the first starter to the last sweet. Mannat Catering serves {" "}
              {SITE.minGuests} guests or more.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="visit__actions">
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--gold btn--lg"
              >
                <WhatsAppIcon />
                <span>WhatsApp · {SITE.phone}</span>
                <ArrowUpRight />
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                <InstagramIcon />
                <span>Message on Instagram</span>
                <ArrowUpRight />
              </a>
              <a
                href={SITE.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                <PinIcon />
                <span>Get directions</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="visit__micro">
              <span>Weddings</span>
              <Sparkle />
              <span>Birthdays</span>
              <Sparkle />
              <span>Special events</span>
              <Sparkle />
              <span>Corporate soirées</span>
            </p>
            <p className="visit__dm-note">
              <Sparkle /> WhatsApp or DM us with your date, venue and guest count — Mannat
              Catering needs at least {SITE.minGuests} guests.
            </p>
          </Reveal>
        </div>

        <Reveal className="visit__card-wrap" delay={0.12} y={38} amount={0.15}>
          <div className="visit-card">
            <div className="visit-card__top">
              <span className="visit-card__kicker">Visit the office</span>
              <span className="visit-card__monogram" aria-hidden="true">
                <Image src="/images/logo-mt.png" alt="" width={234} height={227} sizes="48px" />
              </span>
            </div>

            <a
              className="visit-card__address"
              href={SITE.maps}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="visit-card__icon">
                <PinIcon />
              </span>
              <span>
                <strong>Mannat Event &amp; Catering</strong>
                {SITE.address}
              </span>
              <ArrowUpRight className="visit-card__address-arrow" />
            </a>

            <a
              className="visit-card__contact"
              href={SITE.phoneHref}
              aria-label={`Call Mannat Event & Catering at ${SITE.phone}`}
            >
              <span className="visit-card__icon">
                <PhoneIcon />
              </span>
              <span>
                <strong>Call us</strong>
                {SITE.phone}
              </span>
              <ArrowUpRight className="visit-card__address-arrow" />
            </a>

            <div className="visit-card__divider" />

            <div className="visit-card__hours-head">
              <span className="visit-card__icon">
                <ClockIcon />
              </span>
              <span>
                <strong>Hours</strong>
                Closed on Friday
              </span>
            </div>

            <HoursList />

            <div className="visit-card__divider" />

            <div className="visit-card__social">
              <span>Message or follow</span>
              <div className="visit-card__social-links">
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  <span>WhatsApp us</span>
                  <ArrowUpRight />
                </a>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                  <span>{SITE.instagramHandle}</span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>

          <div className="visit__card-tag" aria-hidden="true">
            <Sparkle /> Est. 2025 · Aurangabad
          </div>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="visit-map" delay={0.08} y={28} amount={0.1}>
          <div className="visit-map__head">
            <p className="eyebrow eyebrow--light">
              <PinIcon />
              <span>Find us on Google Maps</span>
            </p>
            <a href={SITE.maps} target="_blank" rel="noopener noreferrer">
              Open in Google Maps <ArrowUpRight />
            </a>
          </div>
          <div className="visit-map__frame">
            <div className="visit-map__canvas">
              <iframe
                src={SITE.mapEmbed}
                title="Google Map showing the location of Mannat Event & Catering on Kat Kat Gate Rd, Aurangabad"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <span className="visit-map__vignette" aria-hidden="true" />
            </div>

            <div className="visit-map__spot" aria-hidden="true">
              <span className="visit-map__spot-icon">
                <PinIcon />
              </span>
              <span className="visit-map__spot-copy">
                <span className="visit-map__spot-kicker">Mannat Event &amp; Catering</span>
                <strong>Kat Kat Gate Rd, Yunus Colony</strong>
                <span>Jaswantpura, Aurangabad · 431001</span>
              </span>
            </div>

            <div className="visit-map__stamp" aria-hidden="true">
              <svg className="visit-map__stamp-disc" viewBox="0 0 100 100">
                <defs>
                  <path
                    id="visit-map-arc"
                    d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                  />
                </defs>
                <circle className="visit-map__stamp-ring" cx="50" cy="50" r="47" />
                <text className="visit-map__stamp-text">
                  <textPath href="#visit-map-arc" startOffset="0">
                    AURANGABAD · MANNAT EVENT &amp; CATERING ·
                  </textPath>
                </text>
              </svg>
              <Sparkle />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
