import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Services } from './components/Services';
import { AiAudit } from './components/AiAudit';
import { Testimonials } from './components/Testimonials';
import { Cta } from './components/Cta';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-indigo-500/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <AiAudit />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </div>
  );
};

export default App;
