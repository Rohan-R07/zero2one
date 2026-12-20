import React, { useState } from 'react';
import TickerBar from './components/TickerBar';
import Navbar from './components/Navbar';
import MlhTrustBadge from './components/MlhTrustBadge';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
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
import { playClick, playFanfare, playStamp } from './utils/sfx';

const MID_TICKER_ITEMS = [
  '26–27 MARCH 2027',
  'DEVPOST SUBMISSIONS',
  'TOP 8 STAGE FINALE',
  '3 HOT MEALS + WI-FI',
];

export default function App() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [collected, setCollected] = useState(() => new Set());

  const openRegister = () => {
    playClick(sfxEnabled);
    setRegisterOpen(true);
  };

  const closeRegister = () => {
    playClick(sfxEnabled);
    setRegisterOpen(false);
  };

  const triggerConfetti = () => {
    setConfettiKey((k) => k + 1);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    if (next) playClick(true);
  };

  const handleCollectStamp = (id) => {
    setCollected((prev) => {
      if (prev.has(id)) {
        playClick(sfxEnabled);
        return prev;
      }
      const next = new Set(prev);
      next.add(id);
      if (next.size === 3) {
        playFanfare(sfxEnabled);
        triggerConfetti();
      } else {
        playStamp(sfxEnabled);
      }
      return next;
    });
  };

  return (
    <>
      <Preloader />
      <CustomCursor />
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
        <Experience onPhaseSelect={() => playClick(sfxEnabled)} />
        <PixelDivider topColor="#1D1030" bottomColor="#10091D" accentColor="#D6A800" flip />
        <Prizes />
        <Community hasDeploy={collected.has('deploy')} onCollectStamp={handleCollectStamp} />
        <FAQ onInteraction={() => playClick(sfxEnabled)} />
        <FinalCTA onRegister={openRegister} />
      </main>
      <Footer />
      <StampCollector
        collected={collected}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
        onOpenRegister={openRegister}
      />
      <RegisterModal
        open={registerOpen}
        onClose={closeRegister}
        onSuccess={() => {
          playFanfare(sfxEnabled);
          triggerConfetti();
        }}
      />
    </>
  );
}
