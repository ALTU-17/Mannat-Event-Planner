export const SITE = {
  name: "Mannat Event & Catering",
  shortName: "Mannat",
  city: "Aurangabad",
  instagram: "https://www.instagram.com/mannat_event__planner/",
  instagramHandle: "@mannat_event__planner",
  instagramLabel: "mannat_event__planner",
  phone: "+91 84212 22135",
  phoneHref: "tel:+918421222135",
  whatsapp:
    "https://wa.me/918421222135?text=Hi%20Mannat%20Event%20%26%20Catering%2C%20I%20would%20like%20catering%20for%20my%20event.",
  address:
    "Kat Kat Gate Rd, Yunus Colony, opps Majed Dental Clinic, Jaswantpura, Aurangabad, Maharashtra 431001",
  addressShort: "Kat Kat Gate Rd, Aurangabad, Maharashtra 431001",
  maps: "https://maps.app.goo.gl/hAweHntD6m4gJ7mT6",
  mapEmbed:
    "https://www.google.com/maps?q=19.891669,75.344195&z=17&hl=en&output=embed",
  hours: "10:30 AM – 10:30 PM",
  hoursShort: "Mon–Sat · 10:30 AM – 10:30 PM",
  closedDay: "Friday",
  minGuests: 100,
} as const;

export const NAV_LINKS = [
  { label: "Our Story", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "The Mannat Way", href: "#experience" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
] as const;

export const SECTION_IDS = [
  "about",
  "services",
  "experience",
  "menu",
  "gallery",
  "visit",
] as const;
