import { NAV_LINKS, SITE } from "@/lib/site";
import Logo from "./ui/Logo";
import {
  ArrowUp,
  ArrowUpRight,
  CodeIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./ui/Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>
              All parties &amp; events catering, made with heart in Aurangabad.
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
              aria-label={`Chat with Mannat Event & Catering on WhatsApp at ${SITE.phone}`}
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
              aria-label={`Mannat Event & Catering on Instagram (${SITE.instagramHandle})`}
            >
              <InstagramIcon />
              <span>{SITE.instagramHandle}</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Mannat Event &amp; Catering. All rights reserved.</span>
          <span className="footer__bottom-mid">{SITE.addressShort}</span>
          <a href="#top" className="footer__to-top">
            Back to top <ArrowUp />
          </a>
        </div>

        <div className="footer__dev">
          <a
            href="https://altamash-shaikh-portfolio.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="footer__dev-link"
            aria-label="Visit developer portfolio"
          >
            <CodeIcon />
            <span>Developed by: ALTAMASH SHAIKH</span>
          </a>

          <span className="footer__dev-sep" aria-hidden="true" />

          <a href="tel:+919766220055" className="footer__dev-link" aria-label="Call developer">
            <PhoneIcon />
            <span>+91 9766220055</span>
          </a>

          <span className="footer__dev-sep" aria-hidden="true" />

          <a
            href="mailto:skaltamsh789@gmail.com"
            className="footer__dev-link"
            aria-label="Email developer"
          >
            <MailIcon />
            <span>skaltamsh789@gmail.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
