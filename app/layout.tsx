import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./styles/base.css";
import "./styles/loader-header.css";
import "./styles/hero.css";
import "./styles/about-services.css";
import "./styles/method-menu.css";
import "./styles/gallery.css";
import "./styles/visit-footer.css";
import "./styles/reviews.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mannat Event & Catering | Catering & Events in Aurangabad",
  description:
    "Mannat Event & Catering is a catering-first service in Aurangabad, Maharashtra. All parties and events catering — full starters, biryani, gravies, breads, chutneys and sweets menu. Minimum 100 guests. Open Monday to Saturday, closed on Friday.",
  keywords: [
    "Mannat Event & Catering",
    "Mannat Catering Aurangabad",
    "catering Aurangabad",
    "wedding catering Aurangabad",
    "party catering Aurangabad",
    "biryani catering Aurangabad",
    "event catering Maharashtra",
  ],
  authors: [{ name: "Mannat Event & Catering" }],
  creator: "Mannat Event & Catering",
  openGraph: {
    title: "Mannat Event & Catering | Making Every Occasion Memorable",
    description:
      "All parties & events catering in Aurangabad, Maharashtra. Full menu of starters, biryani, gravies, breads, chutneys and sweets. Minimum 100 guests. Closed on Friday.",
    type: "website",
    locale: "en_IN",
    siteName: "Mannat Event & Catering",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mannat Event & Catering | Making Every Occasion Memorable",
    description:
      "All parties & events catering in Aurangabad, Maharashtra. Minimum 100 guests. Closed on Friday.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1b080c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${instrument.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
