"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type PreloaderProps = {
  onReveal: () => void;
  onDone: () => void;
};

const RUN_MS = 1950;
const HOLD_MS = 280;
const EXIT_MS = 1100;

export default function Preloader({ onReveal, onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const reduce = useReducedMotion();
  const revealedRef = useRef(false);

  // Lock the page while the intro plays.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (reduce) {
      if (!revealedRef.current) {
        revealedRef.current = true;
        onReveal();
        onDone();
      }
      return;
    }

    let frame = 0;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();

    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / RUN_MS);
      setProgress(raw * 100);
      if (raw < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      holdTimer = setTimeout(() => {
        if (revealedRef.current) return;
        revealedRef.current = true;
        setLeaving(true);
        onReveal();
        finishTimer = setTimeout(onDone, EXIT_MS);
      }, HOLD_MS);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      if (holdTimer) clearTimeout(holdTimer);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onDone, onReveal, reduce]);

  const count = String(Math.round(progress)).padStart(3, "0");
  const panelTransition = { duration: 0.95, ease: [0.76, 0, 0.24, 1] as const };

  return (
    <div
      className={`preloader ${leaving ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Mannat Event Planner"
    >
      <motion.div
        className="preloader__panel preloader__panel--top"
        initial={{ y: "0%" }}
        animate={{ y: leaving ? "-101%" : "0%" }}
        transition={leaving ? { ...panelTransition, delay: 0.24 } : { duration: 0 }}
      />
      <motion.div
        className="preloader__panel preloader__panel--bottom"
        initial={{ y: "0%" }}
        animate={{ y: leaving ? "101%" : "0%" }}
        transition={leaving ? { ...panelTransition, delay: 0.24 } : { duration: 0 }}
      />

      <motion.div
        className="preloader__seam"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={leaving ? { opacity: [0, 1, 0], scaleX: [0, 1, 0.2] } : { opacity: 0 }}
        transition={{ duration: 1.05, ease: "easeInOut", times: [0, 0.35, 1] }}
        aria-hidden="true"
      />

      <motion.div
        className="preloader__content"
        initial={{ opacity: 1 }}
        animate={leaving ? { opacity: 0, y: -26, scale: 0.97 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: leaving ? 0.4 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="preloader__glow" aria-hidden="true" />
        <div className="preloader__orbit preloader__orbit--one" aria-hidden="true" />
        <div className="preloader__orbit preloader__orbit--two" aria-hidden="true" />

        <div className="preloader__stage" aria-hidden="true">
          <svg className="preloader__cloche" viewBox="0 0 300 230" fill="none">
            <defs>
              <linearGradient id="cloche-gold" x1="70" y1="40" x2="230" y2="160" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#fbe7c0" />
                <stop offset="0.35" stopColor="#e8b466" />
                <stop offset="0.68" stopColor="#b77a36" />
                <stop offset="1" stopColor="#f2cd8f" />
              </linearGradient>
              <linearGradient id="cloche-plate" x1="50" y1="170" x2="250" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#8e5a29" />
                <stop offset="0.5" stopColor="#f3d299" />
                <stop offset="1" stopColor="#9b642f" />
              </linearGradient>
              <radialGradient id="cloche-halo" cx="0.5" cy="0.55" r="0.55">
                <stop offset="0" stopColor="#f4b35a" stopOpacity="0.34" />
                <stop offset="1" stopColor="#f4b35a" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse cx="150" cy="144" rx="142" ry="92" fill="url(#cloche-halo)" />

            {/* rising steam */}
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={[
                  "M120 154 C106 132 134 122 120 100 C110 84 126 74 120 60",
                  "M150 150 C136 126 164 116 150 92 C140 76 156 66 152 50",
                  "M180 154 C166 132 194 122 180 100 C170 84 186 74 180 60",
                ][i]}
                stroke="#f6ca84"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: [0, 0.75, 0], y: [14, -12, -30] }}
                transition={{
                  duration: 2.1,
                  delay: 0.25 + i * 0.32,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* cloche dome */}
            <motion.g
              style={{ transformOrigin: "150px 150px" }}
              animate={{ y: [-2, -19, -2], rotate: [-1.2, 2.2, -1.2] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M66 154 C66 100 100 66 150 66 C200 66 234 100 234 154 Z"
                fill="url(#cloche-gold)"
              />
              <path
                d="M84 140 C88 102 116 80 148 77"
                stroke="#fff7e6"
                strokeOpacity="0.7"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M213 142 C211 124 203 108 190 96"
                stroke="#8a5725"
                strokeOpacity="0.45"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect x="62" y="150" width="176" height="7" rx="3.5" fill="#f7dca9" />
              <circle cx="150" cy="60" r="10" fill="url(#cloche-gold)" stroke="#fbe7c0" strokeWidth="1.5" />
              <path d="M150 42 C152 50 156 54 164 56 C156 58 152 62 150 70 C148 62 144 58 136 56 C144 54 148 50 150 42 Z" fill="#fbe7c0" opacity="0.85" />
            </motion.g>

            {/* plate */}
            <ellipse cx="150" cy="172" rx="122" ry="22" fill="url(#cloche-plate)" />
            <ellipse cx="150" cy="168" rx="122" ry="22" fill="#e8b466" />
            <ellipse cx="150" cy="166" rx="104" ry="17" fill="#2a0c12" fillOpacity="0.55" />
            <ellipse cx="150" cy="166" rx="104" ry="17" stroke="#f5d29a" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="2 7" />
            <ellipse cx="150" cy="163" rx="72" ry="10" stroke="#f5d29a" strokeOpacity="0.35" strokeWidth="1" />

            {/* sparkles */}
            {[
              { x: 46, y: 76, s: 9, d: 0 },
              { x: 256, y: 96, s: 7, d: 0.5 },
              { x: 228, y: 40, s: 11, d: 0.9 },
              { x: 82, y: 34, s: 6, d: 0.3 },
            ].map((s, i) => (
              <motion.path
                key={i}
                d="M0 -10 C0.6 -4 4 -0.6 10 0 C4 0.6 0.6 4 0 10 C-0.6 4 -4 0.6 -10 0 C-4 -0.6 -0.6 -4 0 -10 Z"
                transform={`translate(${s.x} ${s.y}) scale(${s.s / 10})`}
                fill="#fbe7c0"
                animate={{ opacity: [0.1, 0.95, 0.1], scale: [0.6, 1.15, 0.6], rotate: [0, 60, 0] }}
                transition={{ duration: 2.4, delay: s.d, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: `${s.x}px ${s.y}px` }}
              />
            ))}
          </svg>
        </div>

        <div className="preloader__brand">
          <motion.span
            className="preloader__crest"
            initial={{ opacity: 0, scale: 0.72, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/images/logo-mt.png"
              alt=""
              width={234}
              height={227}
              sizes="80px"
              className="preloader__crest-img"
            />
          </motion.span>
          <span className="preloader__eyebrow">Event Planner &amp; Catering · Aurangabad</span>
          <motion.span
            className="preloader__name"
            initial={{ opacity: 0, y: 22, letterSpacing: "0.12em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.01em" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Mannat
          </motion.span>
          <span className="preloader__tagline">Setting the table for something memorable</span>
        </div>

        <div className="preloader__meter">
          <div className="preloader__meter-row">
            <span>Making every occasion memorable</span>
            <span className="preloader__count">
              {count}
              <i>%</i>
            </span>
          </div>
          <div className="preloader__bar">
            <span style={{ transform: `scaleX(${Math.min(1, progress / 100)})` }} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
