"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./ui/Reveal";
import SplineSweet from "./SplineSweet";
import { ArrowUpRight, Sparkle } from "./ui/Icons";
import { SITE } from "@/lib/site";

type MenuGroup = {
  title: string;
  items: string[];
};

type MenuCategory = {
  id: string;
  label: string;
  kicker: string;
  groups: MenuGroup[];
};

const MENU: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    kicker: "Chicken · Mutton · Fish",
    groups: [
      {
        title: "Chicken Starters",
        items: [
          "Chicken Shahi Roll",
          "Chicken Barfi Kabab",
          "Chicken Banjara",
          "Chicken Russian Kabab",
          "Chicken Shi-Kabab",
          "Chicken Chatpata",
          "Chicken Chilli",
          "Chicken Butter",
          "Chicken Khatmit",
          "Chicken Alpham",
          "Chicken Garlic",
          "Chicken 65",
          "Chicken Till Pakoda",
          "Chicken Manchurian",
          "Chicken K.F.C",
          "Chicken Dragon",
          "Chicken Malai Tikka",
          "Chicken Roast",
          "Chicken Tandoor",
          "Chicken Spring Roll",
          "Chicken Stick",
          "Chicken Angara",
          "Chicken Paper",
          "Chicken Tikka Kabab",
          "Chicken Lollypop",
          "Chicken Al-Baik",
          "Chicken Sizzler",
          "Chicken KKM",
          "Chicken Stream",
          "Chicken Lemon",
          "Chicken Crispy",
          "Chicken Finger",
          "Chicken Saatye",
          "Chicken Turkish",
          "Chicken Cheese Chilli",
          "Chicken Wings",
          "Chicken Pasinda",
          "Chicken Malai Kofta",
          "Chicken Kur Kura",
          "Chicken Haryali Tikka",
          "Chicken Popcorn",
          "Chicken Peshawari",
          "Chicken Barqi",
          "Chicken Tawa Fry",
          "Chicken Arabian Kabab",
        ],
      },
      {
        title: "Mutton Starters",
        items: [
          "Mutton Tawa Gosh",
          "Mutton Kashmiri Kofta",
          "Mutton Paper Fry",
          "Mutton Fry",
          "Mutton Kabab Fry",
          "Mutton 65",
          "Mutton K.F.C",
          "Mutton Chat-Pata",
          "Mutton Garlic",
          "Mutton Chab",
          "Mutton Raan",
          "Mutton Shahi Raan",
          "Mutton Al-Fahm",
          "Mutton Dam Raan",
          "Mutton Makhani",
          "Mutton Turkish",
          "Mutton Kashmiri",
          "Mutton Lugmi",
          "Mutton Manchurian",
          "Mutton Cheese Chilli",
          "Mutton Dragon",
          "Mutton Roast",
          "Mutton Peshawari",
        ],
      },
      {
        title: "Fish Starters",
        items: [
          "Fish Ajwani Fry",
          "Fish Fry",
          "Fish Crispy Fry",
          "Fish Roast",
          "Fish Pamplet",
          "Fish Kashmiri",
          "Fish Turkish",
          "Fish Stick",
          "Fish Boneless",
          "Fish Chilli Fry",
          "Fish Finger",
          "Fish Tawa Fry",
          "Fish Garlic",
          "Fish Lemon",
          "Fish Popcorn",
          "Fish Masala Fry",
          "Fish BBQ",
          "Fish Chat-Pata",
          "Afghani Titar",
          "Prawns Crispy",
          "Prawns Chilli",
          "Prawns Garlic Fry",
          "Prawns Butter Fry",
        ],
      },
    ],
  },
  {
    id: "biryani",
    label: "Biryani & Rice",
    kicker: "Slow-cooked & dum-sealed",
    groups: [
      {
        title: "Biryani & Rice",
        items: [
          "Chicken Biryani",
          "Zafrani Biryani",
          "Sufyani Biryani",
          "Kofat Biryani",
          "Zam Zam Biryani",
          "Mutton Biryani",
          "Chicken Mandi",
          "Chicken Al-Fahm Mandi",
          "Chicken Tandoori Mandi",
          "Chicken Juicy Mandi",
          "Chicken Arabian Mandi",
          "Mutton Mandi",
          "Mutton Al-Fahm Mandi",
          "Mutton Fry Mandi",
          "Mutton Juicy Mandi",
          "Mutton Raan Mandi",
          "Mutton Sabit Mandi",
          "Kashmiri Pulao",
          "Kaju Biryani",
          "Afghani Pulao",
          "Steam Rice",
          "Zeera Rice",
          "Bagara Rice",
        ],
      },
    ],
  },
  {
    id: "mains",
    label: "Main Course",
    kicker: "Rich gravies, cooked fresh",
    groups: [
      {
        title: "Chicken Gravy",
        items: [
          "Chicken Murg Musallam",
          "Chicken Punjabi",
          "Chicken Afghani",
          "Chicken Chat-Pata",
          "Chicken Achari",
          "Chicken KKM",
          "Chicken Shahi",
          "Chicken Lahori",
          "Chicken RED",
          "Chicken Green",
          "Chicken Dhaba",
          "Chicken Paper",
          "Chicken Rose",
          "Chicken Lapeta",
          "Chicken Changairi",
          "Chicken Mughlai",
          "Chicken Palak",
          "Chicken Soup",
          "Chicken Curry",
          "Chicken Peshawari",
          "Chicken Barqi",
          "Chicken Roghan",
          "Chicken Butter Masala",
        ],
      },
      {
        title: "Mutton Gravy",
        items: [
          "Mutton Murg Musallam",
          "Mutton Punjabi",
          "Mutton Afghani",
          "Mutton Chat-Pata",
          "Mutton Achari",
          "Mutton Pakistani Nihari",
          "Mutton Shahi",
          "Mutton Lahori",
          "Mutton RED",
          "Mutton Green",
          "Mutton Dhaba",
          "Mutton Paper",
          "Mutton Rose",
          "Mutton Lapeta",
          "Mutton Changairi",
          "Mutton Mughlai",
          "Mutton Marag",
          "Mutton Soup",
          "Mutton Curry",
          "Mutton Peshawari",
          "Mutton Barqi",
          "Mutton Roghan",
          "Mutton Butter Masala",
        ],
      },
    ],
  },
  {
    id: "breads",
    label: "Roti & Breads",
    kicker: "Hot from the tandoor",
    groups: [
      {
        title: "Roti & Breads",
        items: [
          "HYD Lachha Paratha",
          "Crispy Lachha Paratha",
          "Garlic Naan",
          "Steam Paratha",
          "Youtube Naan",
          "Lacha Paratha",
          "Khamiri Roti",
          "Romali Roti",
          "Baby Naan",
          "Shirmal",
          "Chapati",
          "Poori",
          "Coriander Tandoori Naan",
          "Coriander Chapati",
        ],
      },
    ],
  },
  {
    id: "chaat",
    label: "Chaat & Chutney",
    kicker: "Salads, chutneys & sides",
    groups: [
      {
        title: "Chaat & Chutney",
        items: [
          "Dahi Chutney",
          "Kachumber",
          "Green Salad",
          "Russian Salad",
          "Mayonnaise Chutney",
          "Pudina Chutney",
          "Tomato Chutney",
          "Baingan Chutney",
        ],
      },
    ],
  },
  {
    id: "sweets",
    label: "Sweets",
    kicker: "One more spoon",
    groups: [
      {
        title: "Sweets",
        items: [
          "Apricot Delight",
          "Royal Falooda",
          "Kashmiri Rabdi",
          "Qubani Sweet",
          "Dil E Firdous",
          "Rasmalai",
          "Mango Angori",
          "Sitafal Cream",
          "Shaitoot Malai",
          "Kaju Malai",
          "Badam Rabdi",
          "Chaska Maska",
          "Gajar Ka Halwa",
          "Dudhiya Ka Halwa",
          "Rose Rabdi",
          "Mango Rabdi",
          "Mango Mastani",
          "Fruit Custard",
          "Fruit Falooda",
          "Gulshan Rabdi",
          "Shahi Tukda",
          "Double Ka Meetha",
          "Apple Blast",
        ],
      },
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
  const totalDishes = current.groups.reduce((count, group) => count + group.items.length, 0);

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
              Our full catering menu — starters, biryani, slow-cooked gravies, tandoori breads,
              chutneys and sweets. Choose the dishes you love and we will cook them fresh for your
              function.
            </p>
          </Reveal>
        </div>

        <div className="menu__layout">
          <div className="menu__panel">
            <Reveal y={22}>
              <div className="menu__tabs" role="tablist" aria-label="Full catering menu categories">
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
                    <span>{String(totalDishes).padStart(2, "0")} dishes</span>
                  </div>
                  {current.groups.map((group) => (
                    <div className="menu__group" key={group.title}>
                      <h3 className="menu__group-title">
                        {group.title}
                        <em>{String(group.items.length).padStart(2, "0")}</em>
                      </h3>
                      <ul className="menu__dishes">
                        {group.items.map((item) => (
                          <li className="menu__dish" key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <Reveal y={18}>
              <p className="menu__note">
                <Sparkle />
                <span>
                  Full menu — pick any dishes for your function. Mannat Catering serves gatherings
                  of {SITE.minGuests} guests or more. Jain and custom menus are available on
                  request.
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
                  src="/images/starter-table.webp"
                  alt="A starter table with kebab platters, chicken starters, a naan basket, curries and chutneys"
                  fill
                  sizes="(max-width: 900px) 86vw, 40vw"
                  className="menu__img"
                />
              </div>
              <div className="menu__plate-label">
                <span>Mannat</span>
                <em>signature spread</em>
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
