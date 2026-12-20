import React from 'react';
import TickerBar from './components/TickerBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import About from './sections/About';
import Tracks from './sections/Tracks';
import Experience from './sections/Experience';
import Prizes from './sections/Prizes';
import Community from './sections/Community';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';

export default function App() {
  return (
    <>
      <TickerBar />
      <Navbar />
      <main id="top" className="min-h-[1024px]">
        <Hero />
        <Intro />
        <About />
        <Tracks />
        <Experience />
        <Prizes />
        <Community />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
