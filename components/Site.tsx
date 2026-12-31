"use client";

import { useCallback, useEffect, useState } from "react";
import Preloader from "./Preloader";
import Header from "./Header";
import Hero from "./Hero";
import Ticker from "./Ticker";
import About from "./About";
import Founder from "./Founder";
import Services from "./Services";
import Method from "./Method";
import MenuSection from "./MenuSection";
import TeamBanner from "./TeamBanner";
import Gallery from "./Gallery";
import EventMoments from "./EventMoments";
import Visit from "./Visit";
import Reviews from "./Reviews";
import Footer from "./Footer";
import CursorGlow from "./CursorGlow";
import ScrollProgress from "./ScrollProgress";

export default function Site() {
  const [introChecked, setIntroChecked] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setShowLoader(false);
      setReady(true);
    } else if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }
    setIntroChecked(true);
  }, []);

  const handleReveal = useCallback(() => {
    setReady(true);
  }, []);

  const handleDone = useCallback(() => {
    setShowLoader(false);
  }, []);

  return (
    <>
      {introChecked && showLoader && <Preloader onReveal={handleReveal} onDone={handleDone} />}
      <CursorGlow />
      <ScrollProgress />
      <Header ready={ready} />

      <main id="main">
        <Hero ready={ready} />
        <Ticker />
        <About />
        <Services />
        <Method />
        <MenuSection />
        <Founder />
        <TeamBanner />
        <Gallery />
        <EventMoments />
        <Visit />
        <Reviews />
      </main>

      <Footer />
    </>
  );
}
