import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';

import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import AboutMe from './components/AboutMe';
import ContactForm from './components/ContactForm';
import Hero from './components/Hero';
import useSectionTracking, { trackEvent } from './hooks/useSectionTracking';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [brandText, setBrandText] = useState("EWIL ASCANIO");
  const originalBrand = "EWIL ASCANIO";

  useSectionTracking(!isLoading);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);
      setShowScrollTop(scrollY > 600);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const triggerScramble = () => {
    let iterations = 0;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ_@#*+$";
    const interval = setInterval(() => {
      setBrandText((prev) =>
        prev
          .split("")
          .map((char, index) => {
            if (index < iterations) {
              return originalBrand[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iterations >= originalBrand.length) {
        clearInterval(interval);
        setBrandText(originalBrand);
      }
      iterations += 1;
    }, 38);
  };

  const smoothScrollTo = (id) => {
    setMobileMenuOpen(false);
    trackEvent('nav_click', { section: id });
    const element = document.getElementById(id);
    if (element) {
      const navbarOffset = 80;
      const viewportHeight = window.innerHeight;
      const rect = element.getBoundingClientRect();
      let targetTop;

      if (rect.height <= viewportHeight - navbarOffset) {
        targetTop = rect.top + window.scrollY - (viewportHeight - rect.height) / 2;
      } else {
        targetTop = rect.top + window.scrollY - navbarOffset;
      }

      window.scrollTo({
        top: id === 'inicio' ? 0 : targetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <>
        <CustomCursor />

      <div className="selection:bg-orange-500/30 text-white min-h-screen relative overflow-x-hidden">
        
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

        <Navbar
          isScrolled={isScrolled}
          scrollProgress={scrollProgress}
          brandText={brandText}
          triggerScramble={triggerScramble}
          smoothScrollTo={smoothScrollTo}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        <Hero smoothScrollTo={smoothScrollTo} />

        <Projects />

        <TechStack />

        <AboutMe />

        <ContactForm />

        <Footer smoothScrollTo={smoothScrollTo} />

        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 15 }}
              onClick={() => smoothScrollTo('inicio')}
              className="fixed bottom-6 right-6 p-3 bg-orange-500 hover:bg-orange-600 border border-orange-400/20 text-white rounded-2xl cursor-pointer shadow-lg hover:shadow-orange-500/20 z-40 transition-all flex items-center justify-center interactive-hover"
            >
              <ChevronUp size={16} />
            </motion.button>
          )}
        </AnimatePresence>

      </div>
      </>
      )}

      <SpeedInsights />
    </>
  );
}
