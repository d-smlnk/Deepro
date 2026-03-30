"use client";

import { Header } from '../components/Header';
import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { About } from '../components/sections/About';
import { Projects } from '../components/sections/Projects';
import { WhyChoose } from '../components/sections/WhyChoose';
import { CTA } from '../components/sections/CTA';
import { Contact } from '../components/sections/Contact';
import { Footer } from '../components/Footer';

export function HomePage() {
  return (
    <div className="bg-slate-950">
      <Header />
      <Hero />
      <Services />
      <About />
      <Projects />
      <WhyChoose />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}
