"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./ui/Reveal";
import SplineSweet from "./SplineSweet";
import { ArrowUpRight, Sparkle } from "./ui/Icons";

const MENU = [
  {
    id: "starters",
    label: "Chaat & Starters",
    kicker: "To begin",
    items: [
      { name: "Dahi Puri Chaat", desc: "Crisp puris, chilled yogurt, tangy chutneys and a shower of sev.", tag: "House favourite" },
      { name: "Paneer Tikka", desc: "Charred cottage cheese, smoked spices and a mint drizzle." },
      { name: "Hara Bhara Kebab", desc: "Spinach, green peas and cashew, pan-seared to a golden crust." },
      { name: "Tandoori Chicken", desc: "Juicy chicken in a herby mint marinade, finished in the tandoor." },
      { name: "Chicken & Fish Cutlet", desc: "Crisp golden chicken and fish cutlets, served hot with mint chutney." },
    ],
  },
  {
    id: "counters",
    label: "Live Counters",
    kicker: "Cooked in front of you",
    items: [
      { name: "Chaat Counter", desc: "Pani puri, dahi puri and sev puri, assembled live to your spice level.", tag: "Most loved" },
      { name: "Tandoor & Sizzler", desc: "Kebabs, tikkas and grilled vegetables, straight off the flame." },
      { name: "Pasta & Pizza", desc: "Made-to-order pastas and wood-fired-style pizzas for every age." },
      { name: "Mocktail Bar", desc: "Seasonal coolers, desi twists and zero-proof cocktails, shaken fresh." },
      { name: "Chai & Coffee Station", desc: "Masala chai, filter coffee and warm cookies for the late-night talks." },
    ],
  },
  {
    id: "mains",
    label: "Main Course",
    kicker: "The heart of the feast",
    items: [
      { name: "Hyderabadi Biryani", desc: "Long-grain rice, saffron, fried onions and aromatic spices, sealed and slow-cooked.", tag: "Signature" },
      { name: "Authentic Naan Khaliya", desc: "Rich, slow-cooked curry with aromatic spices, served with soft naan." },
      { name: "Chicken Lapeta", desc: "Chicken slow-cooked in a thick, spiced onion-tomato masala with a smoky finish." },
      { name: "Green Chicken Gravy", desc: "Tender chicken simmered in a vibrant coriander-mint gravy with gentle spices." },
      { name: "Malvani Curry", desc: "Coconut, kokum and coastal spices for a rich, tangy curry." },
      { name: "Assorted Indian Breads", desc: "Butter roti, garlic naan and laccha paratha, hot from the tandoor." },
    ],
  },
  {
    id: "desserts",
    label: "Sweet Endings",
    kicker: "One more spoon",
    items: [
      { name: "Gulab Jamun", desc: "Warm, soft and soaked in rose-scented syrup." },
      { name: "Jalebi & Rabri", desc: "Crisp golden spirals with saffron rabri and pistachio.", tag: "Crowd pleaser" },
      { name: "Khubani Ka Meetha", desc: "Slow-cooked apricots in a rich, glossy syrup, served chilled with cream." },
      { name: "Double Ka Meetha", desc: "Soft fried bread soaked in saffron milk, layered with khoya and dry fruits." },
      { name: "Shahi Tukda", desc: "Crisp golden bread topped with chilled rabri, saffron and pistachios." },
    ],
  },
];

const TAB_KEYS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

export default function MenuSection() {
  const [tab, setTab] = useState(0);
  const current = MENU[tab];

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key in TAB_KEYS) next = (index + TAB_KEYS[event.key] + MENU.length) % MENU.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = MENU.length - 1;
    else return;
    event.preventDefault();
    setTab(next);
    document.getElementById(`menu-tab-${MENU[next].id}`)?.focus();
  };

  return (
    <section id="menu" className="menu section section--green" aria-labelledby="menu-title">
      <div className="menu__bg" aria-hidden="true">
        <div className="menu__glow menu__glow--one" />
        <div className="menu__glow menu__glow--two" />
        <span className="menu__leaf menu__leaf--one" />
        <span className="menu__leaf menu__leaf--two" />
      </div>

      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow--gold">
                <span className="eyebrow__num">04</span>
                <span className="eyebrow__line" />
                <span>From our kitchen</span>
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="menu-title" className="section-title section-title--light">
                Come hungry. <em>Leave happy.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="section-head__side-wrap">
            <p className="section-head__side">
              All parties &amp; events catering, shaped around your guests, your cuisine and your
              budget. Here is a little taste of what we can create together.
            </p>
          </Reveal>
        </div>

        <div className="menu__layout">
          <div className="menu__panel">
            <Reveal y={22}>
              <div className="menu__tabs" role="tablist" aria-label="Sample menu categories">
                {MENU.map((section, i) => (
                  <button
                    key={section.id}
                    id={`menu-tab-${section.id}`}
                    type="button"
                    role="tab"
                    aria-selected={tab === i}
                    aria-controls={`menu-panel-${section.id}`}
                    tabIndex={tab === i ? 0 : -1}
                    className={`menu__tab ${tab === i ? "is-active" : ""}`}
                    onClick={() => setTab(i)}
                    onKeyDown={(event) => onTabKeyDown(event, i)}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="menu__list-wrap">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  id={`menu-panel-${current.id}`}
                  role="tabpanel"
                  aria-labelledby={`menu-tab-${current.id}`}
                  className="menu__list"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="menu__list-head">
                    <span>{current.kicker}</span>
                    <span>{String(current.items.length).padStart(2, "0")} plates</span>
                  </div>
                  {current.items.map((item) => (
                    <div className="dish" key={item.name}>
                      <div className="dish__top">
                        <h3 className="dish__name">{item.name}</h3>
                        {item.tag && <span className="dish__tag">{item.tag}</span>}
                        <span className="dish__line" aria-hidden="true" />
                      </div>
                      <p className="dish__desc">{item.desc}</p>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <Reveal y={18}>
              <p className="menu__note">
                <Sparkle />
                <span>
                  Sample menu — every menu is tailored to your occasion, cuisine and budget. Jain
                  and custom menus are available on request.
                </span>
              </p>
              <a href="#visit" className="text-link text-link--gold menu__link">
                <span>Let’s build your menu</span>
                <ArrowUpRight />
              </a>
            </Reveal>
          </div>

          <Reveal className="menu__visual" delay={0.1} y={36} amount={0.1}>
            <div className="menu__plate">
              <span className="menu__plate-ring menu__plate-ring--outer" aria-hidden="true" />
              <span className="menu__plate-ring menu__plate-ring--inner" aria-hidden="true" />
              <div className="menu__plate-img">
                <Image
                  src="/images/catering-spread.webp"
                  alt="An overhead spread of biryani, curries, kebabs and breads in brass serveware"
                  fill
                  sizes="(max-width: 900px) 86vw, 40vw"
                  className="menu__img"
                />
              </div>
              <div className="menu__plate-label">
                <span>Mannat</span>
                <em>signature feast</em>
              </div>
              <span className="menu__plate-star menu__plate-star--one" aria-hidden="true">
                <Sparkle />
              </span>
              <span className="menu__plate-star menu__plate-star--two" aria-hidden="true">
                <Sparkle />
              </span>
            </div>
            <SplineSweet />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
