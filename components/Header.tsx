"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SECTION_IDS, SITE } from "@/lib/site";
import Logo from "./ui/Logo";
import { ArrowUpRight, CloseIcon, InstagramIcon, PhoneIcon, Sparkle, WhatsAppIcon } from "./ui/Icons";

type HeaderProps = {
  ready: boolean;
};

export default function Header({ ready }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ready]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 250);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <>
      <motion.header
        className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-hidden" : ""}`}
        initial={{ y: -84, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -84, opacity: 0 }}
        transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container site-header__inner">
          <Logo />

          <nav className="site-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`site-nav__link ${active === link.href ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              className="site-header__ig"
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mannat Event & Catering on Instagram (opens in a new tab)"
            >
              <InstagramIcon />
            </a>
            <a
              className="site-header__wa"
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with Mannat Event & Catering on WhatsApp at ${SITE.phone} (opens in a new tab)`}
              title={`WhatsApp ${SITE.phone}`}
            >
              <WhatsAppIcon />
            </a>
            <a href="#visit" className="btn btn--gold btn--small site-header__cta">
              <span>Get a quote</span>
              <ArrowUpRight />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu__glow" aria-hidden="true" />
            <div className="container mobile-menu__bar">
              <Logo onClick={() => setOpen(false)} />
              <button
                ref={closeRef}
                type="button"
                className="mobile-menu__close"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="container mobile-menu__body">
              <p className="mobile-menu__eyebrow">
                <Sparkle /> Menu
              </p>
              <nav className="mobile-menu__nav" aria-label="Mobile primary">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="mobile-menu__link"
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.22 + i * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="mobile-menu__num">0{i + 1}</span>
                    <span>{link.label}</span>
                    <ArrowUpRight />
                  </motion.a>
                ))}
              </nav>
            </div>

            <motion.div
              className="container mobile-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.5 }}
            >
              <div className="mobile-menu__contacts">
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  <span>WhatsApp us</span>
                </a>
                <a href={SITE.phoneHref}>
                  <PhoneIcon />
                  <span>{SITE.phone}</span>
                </a>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                  <span>{SITE.instagramHandle}</span>
                </a>
              </div>
              <p>{SITE.addressShort}</p>
              <p className="mobile-menu__hours">
                {SITE.hoursShort} · Closed {SITE.closedDay}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
