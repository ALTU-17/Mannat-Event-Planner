"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Sparkle } from "./ui/Icons";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => <span className="sweet-widget__loading">Warming up…</span>,
});

class SplineBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const Placeholder = () => (
  <div className="sweet-widget__placeholder" aria-hidden="true">
    <Sparkle />
    <span>3D</span>
  </div>
);

export default function SplineSweet() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const desktop = window.matchMedia("(min-width: 901px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    const arm = () => {
      observer?.disconnect();
      if (!desktop.matches || reduce.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShow(true);
            observer?.disconnect();
          }
        },
        { rootMargin: "320px 0px" },
      );
      observer.observe(el);
    };

    const onChange = () => {
      if (!desktop.matches || reduce.matches) setShow(false);
      else arm();
    };

    arm();
    desktop.addEventListener("change", onChange);
    reduce.addEventListener("change", onChange);

    return () => {
      observer?.disconnect();
      desktop.removeEventListener("change", onChange);
      reduce.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="sweet-widget"
      role="group"
      aria-label="Spin the laddu: an interactive 3D sweet made with Spline. Drag to play."
    >
      <div className="sweet-widget__disc">
        {show ? (
          <div className="sweet-widget__filter">
            <SplineBoundary fallback={<Placeholder />}>
              <Spline
                scene="/spline/laddu.splinecode"
                renderOnDemand={false}
                htmlContentMode="none"
                style={{ width: "100%", height: "100%" }}
              />
            </SplineBoundary>
          </div>
        ) : (
          <Placeholder />
        )}
      </div>
      <div className="sweet-widget__copy">
        <strong>Spin the laddu</strong>
        <span>A little 3D sweetness — drag to play</span>
        <span className="sweet-widget__credit">
          <Sparkle /> 3D by Spline
        </span>
      </div>
    </div>
  );
}
