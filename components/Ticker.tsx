import { Sparkle } from "./ui/Icons";

const ITEMS = [
  "Catering",
  "Starters",
  "Biryani & Mandi",
  "Main Course",
  "Sweets",
  "Weddings",
  "Birthdays",
  "Special Events",
];

function TickerGroup() {
  return (
    <div className="ticker__group">
      {ITEMS.map((item, i) => (
        <span className="ticker__item" key={`${item}-${i}`}>
          <span className={i % 3 === 1 ? "ticker__italic" : undefined}>{item}</span>
          <Sparkle className="ticker__star" />
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker-wrap" aria-hidden="true">
      <div className="ticker">
        <div className="ticker__track">
          <TickerGroup />
          <TickerGroup />
        </div>
      </div>
    </div>
  );
}
