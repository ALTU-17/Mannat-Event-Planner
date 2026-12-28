import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./styles/base.css";
import "./styles/loader-header.css";
import "./styles/hero.css";
import "./styles/about-services.css";
import "./styles/method-menu.css";
import "./styles/gallery.css";
import "./styles/visit-footer.css";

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
  title: "Mannat Event Planner | Event Planning & Catering in Aurangabad",
  description:
    "Mannat Event Planner is a premier event planning and catering service in Chhatrapati Sambhajinagar (Aurangabad). All parties and events catering — weddings, birthdays, décor, live counters and special events. Making every occasion memorable.",
  keywords: [
    "Mannat Event Planner",
    "event planner Aurangabad",
    "catering Aurangabad",
    "wedding planner Chhatrapati Sambhajinagar",
    "birthday party planner Aurangabad",
    "live counters",
    "event catering Maharashtra",
  ],
  authors: [{ name: "Mannat Event Planner" }],
  creator: "Mannat Event Planner",
  openGraph: {
    title: "Mannat Event Planner | Making Every Occasion Memorable",
    description:
      "All parties & events catering, weddings, birthdays and special events in Chhatrapati Sambhajinagar, Maharashtra. Planning, catering, décor and venue support by Mannat Event Planner.",
    type: "website",
    locale: "en_IN",
    siteName: "Mannat Event Planner",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mannat Event Planner | Making Every Occasion Memorable",
    description:
      "All parties & events catering, weddings, birthdays and special events in Chhatrapati Sambhajinagar, Maharashtra.",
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
