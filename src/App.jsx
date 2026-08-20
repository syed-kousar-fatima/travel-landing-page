import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Partners from './components/sections/Partners';
import Features from './components/sections/Features';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Statistics from './components/sections/Statistics';
import NatureImpact from './components/sections/NatureImpact';
import SustainabilityTimeline from './components/sections/SustainabilityTimeline';
import Testimonials from './components/sections/Testimonials';
import Pricing from './components/sections/Pricing';
import FAQ from './components/sections/FAQ';
import BlogPreview from './components/sections/BlogPreview';
import CTA from './components/sections/CTA';
import Newsletter from './components/sections/Newsletter';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import FloatingContact from './components/floating/FloatingContact';
import WhatsAppButton from './components/floating/WhatAppButton';
import BackToTop from './components/common/BackToTop';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-300">
        <Navbar />
        <main>
          <Hero />
          <Partners />
          <Features />
          <About />
          <Services />
          <Statistics />
          <NatureImpact />
          <SustainabilityTimeline />
          <Testimonials />
          <Pricing />
          <FAQ />
          <BlogPreview />
          <CTA />
          <Newsletter />
          <Contact />
        </main>
        <Footer />
        <FloatingContact />
        <WhatsAppButton />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
