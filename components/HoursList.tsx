"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const CLOSED_INDEX = 4;

export default function HoursList() {
  const [todayIndex, setTodayIndex] = useState<number | null>(null);
  const [openNow, setOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => {
      try {
        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          weekday: "long",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
        }).formatToParts(new Date());
        const weekday = parts.find((part) => part.type === "weekday")?.value ?? "";
        const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
        const minute = Number(parts.find((part) => part.type === "minute")?.value ?? "0");
        const minutes = hour * 60 + minute;
        const dayIndex = DAYS.indexOf(weekday);
        setTodayIndex(dayIndex);
        setOpenNow(
          dayIndex !== CLOSED_INDEX && minutes >= 10 * 60 + 30 && minutes < 22 * 60 + 30,
        );
      } catch {
        setTodayIndex(null);
        setOpenNow(null);
      }
    };

    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const status =
    openNow === null || todayIndex === null
      ? `Mon–Sat · ${SITE.hours} · Closed Friday`
      : todayIndex === CLOSED_INDEX
        ? "Closed today (Friday) · opens Saturday at 10:30 AM"
        : openNow
          ? "Open now · until 10:30 PM"
          : "Closed now · opens at 10:30 AM";

  return (
    <div className="hours">
      <div className="hours__status" aria-live="polite">
        <span className={`hours__dot ${openNow ? "is-open" : ""}`} aria-hidden="true" />
        <span>{status}</span>
      </div>

      <ul className="hours__list">
        {DAYS.map((day, i) => {
          const closed = i === CLOSED_INDEX;
          const className = [i === todayIndex ? "is-today" : "", closed ? "is-closed" : ""]
            .filter(Boolean)
            .join(" ");
          return (
            <li key={day} className={className || undefined}>
              <span className="hours__day">
                {day}
                {i === todayIndex && <em>Today</em>}
              </span>
              <span className="hours__dots" aria-hidden="true" />
              <span className="hours__time">{closed ? "Closed" : SITE.hours}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
