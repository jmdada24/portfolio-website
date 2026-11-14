
'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Hero from '@/components/pages/landing-page/Hero';
import ProjectsPreview from '@/components/pages/landing-page/ProjectsPreview';
import Contact from '@/components/pages/landing-page/Contact';
import Footer from '@/components/Footer';
import PageLoader from '@/components/pages/landing-page/PageLoader';
import SpaceStars from '@/components/ui/SpaceStars';

const HOME_ENTRY_KEY = 'home-entry-loader-shown';

export default function HomeClient() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const navigationEntry = performance.getEntriesByType(
      'navigation'
    )[0] as PerformanceNavigationTiming | undefined;

    const navType = navigationEntry?.type;

    const alreadyShownOnThisTab =
      sessionStorage.getItem(HOME_ENTRY_KEY) === 'true';

    const shouldShowLoader =
      navType === 'reload' ||
      (navType === 'navigate' && !alreadyShownOnThisTab);

    if (!shouldShowLoader) {
      return;
    }

    const startTimer = window.setTimeout(() => {
      sessionStorage.setItem(HOME_ENTRY_KEY, 'true');
      setLoading(true);
    }, 0);

    return () => window.clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!loading) return;

    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [loading]);

  return (
    <>
      <PageLoader isVisible={loading} />

      <AnimatePresence mode="wait">
        {!loading && (
          <motion.div
            key="home-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.45,
              ease: 'easeOut',
            }}
          >
            <main className="bg-[#0B0B0B]">
              <Hero />

              <div
                className="relative isolate -mt-px overflow-hidden"
                style={{
                  background: `linear-gradient(
                    to bottom,
                    #0B0B0B 0%,
                    #0C0D10 28%,
                    #101013 55%,
                    #0C0B0D 79%,
                    #080605 100%
                  )`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    background: `radial-gradient(
                      ellipse at 12% 52%,
                      rgba(185, 75, 25, 0.035),
                      transparent 45%
                    ),
                    radial-gradient(
                      ellipse at 88% 76%,
                      rgba(245, 131, 46, 0.025),
                      transparent 42%
                    )`,
                  }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    maskImage: `linear-gradient(
                      to bottom,
                      transparent 0%,
                      black 13%,
                      black 88%,
                      transparent 100%
                    )`,
                  }}
                >
                  <SpaceStars />
                </div>

                <div id="projects" className="relative z-10">
                  <ProjectsPreview />
                </div>

                <div id="contact" className="relative z-10">
                  <Contact />
                </div>
              </div>
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
