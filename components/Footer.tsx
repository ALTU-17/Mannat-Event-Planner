import { NAV_LINKS, SITE } from "@/lib/site";
import Logo from "./ui/Logo";
import { ArrowUp, ArrowUpRight, InstagramIcon, Sparkle, WhatsAppIcon } from "./ui/Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>
              Event planning &amp; catering, made with heart in Chhatrapati Sambhajinagar.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer__contact">
            <a
              className="footer__ig"
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with Mannat Event Planner on WhatsApp at ${SITE.phone}`}
            >
              <WhatsAppIcon />
              <span>{SITE.phone}</span>
              <ArrowUpRight />
            </a>
            <a
              className="footer__ig"
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Mannat Event Planner on Instagram (${SITE.instagramHandle})`}
            >
              <InstagramIcon />
              <span>{SITE.instagramHandle}</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">
          <span>Mannat</span>
          <em>
            <Sparkle /> every occasion, memorable.
          </em>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Mannat Event Planner. All rights reserved.</span>
          <span className="footer__bottom-mid">{SITE.addressShort}</span>
          <a href="#top" className="footer__to-top">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
