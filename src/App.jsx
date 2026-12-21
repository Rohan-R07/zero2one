import React, { useState } from 'react';
import TickerBar from './components/TickerBar';
import Navbar from './components/Navbar';
import MlhTrustBadge from './components/MlhTrustBadge';
import Preloader from './components/Preloader';
import Footer from './components/Footer';
import RegisterModal from './components/RegisterModal';
import PixelDivider from './components/PixelDivider';
import ConfettiCanvas from './components/ConfettiCanvas';
import StampCollector from './components/StampCollector';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import About from './sections/About';
import Tracks from './sections/Tracks';
import Experience from './sections/Experience';
import Prizes from './sections/Prizes';
import Community from './sections/Community';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';

const MID_TICKER_ITEMS = [
  '26–27 MARCH 2027',
  'DEVPOST SUBMISSIONS',
  'TOP 8 STAGE FINALE',
  '3 HOT MEALS + WI-FI',
];

export default function App() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [collected, setCollected] = useState(() => new Set());

  const openRegister = () => {
    setRegisterOpen(true);
  };

  const closeRegister = () => {
    setRegisterOpen(false);
  };

  const triggerConfetti = () => {
    setConfettiKey((k) => k + 1);
  };

  const handleCollectStamp = (id) => {
    setCollected((prev) => {
      if (prev.has(id)) {
        return prev;
      }
      const next = new Set(prev);
      next.add(id);
      if (next.size === 3) {
        triggerConfetti();
      }
      return next;
    });
  };

  return (
    <>
      <Preloader />
      <MlhTrustBadge />
      <ConfettiCanvas burstKey={confettiKey} />
      <TickerBar />
      <Navbar onRegister={openRegister} />
      <main id="top" className="min-h-[1024px]">
        <Hero onRegister={openRegister} />
        <PixelDivider topColor="#10091D" bottomColor="#D6A800" accentColor="#A855F7" />
        <Intro hasChai={collected.has('chai')} onCollectStamp={handleCollectStamp} />
        <About />
        <Tracks hasPrompt={collected.has('prompt')} onCollectStamp={handleCollectStamp} />
        <TickerBar items={MID_TICKER_ITEMS} variant="gold" reverse />
        <Experience />
        <PixelDivider topColor="#1D1030" bottomColor="#10091D" accentColor="#D6A800" flip />
        <Prizes />
        <Community hasDeploy={collected.has('deploy')} onCollectStamp={handleCollectStamp} />
        <FAQ />
        <FinalCTA onRegister={openRegister} />
      </main>
      <Footer />
      <StampCollector
        collected={collected}
        onOpenRegister={openRegister}
      />
      <RegisterModal
        open={registerOpen}
        onClose={closeRegister}
        onSuccess={triggerConfetti}
      />
    </>
  );
}
