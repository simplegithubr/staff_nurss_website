'use client';

import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Education } from '@/components/sections/Education';
import { Timeline } from '@/components/sections/Timeline';
import { Services } from '@/components/sections/Services';
import { Statistics } from '@/components/sections/Statistics';
import { Testimonials } from '@/components/sections/Testimonials';
import { Gallery } from '@/components/sections/Gallery';
import { Contact } from '@/components/sections/Contact';
import type { Language } from '@/types';

export default function Home() {
  const [currentLang, setCurrentLang] = React.useState<Language>('en');

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
  };

  return (
    <main className="min-h-screen">
      <Header currentLang={currentLang} onLanguageChange={handleLanguageChange} />

      <Hero currentLang={currentLang} />
      <About currentLang={currentLang} />
      <Education currentLang={currentLang} />
      <Timeline currentLang={currentLang} />
      <Services currentLang={currentLang} />
      <Statistics currentLang={currentLang} />
      <Testimonials currentLang={currentLang} />
      <Gallery currentLang={currentLang} />
      <Contact currentLang={currentLang} />

      <Footer currentLang={currentLang} />
    </main>
  );
}
