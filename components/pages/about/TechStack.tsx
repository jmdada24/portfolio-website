
'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import { ChevronLeft, ChevronRight, Code2 } from 'lucide-react';
import { techStackItems } from '@/lib/techstack';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

const SCROLL_SPEED = 32;
const SCROLL_STEP = 200;

export default function TechStack() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const positionRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track || techStackItems.length === 0) {
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let inView = false;
    let animationFrame = 0;
    let lastTime: number | null = null;

    const animate = (time: number) => {
      if (lastTime !== null && !pausedRef.current) {
        const halfWidth = track.scrollWidth / 2;

        if (halfWidth > 0) {
          const delta =
            Math.min(time - lastTime, 50) / 1000;

          positionRef.current =
            (positionRef.current + SCROLL_SPEED * delta) %
            halfWidth;

          track.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
        }
      }

      lastTime = time;

      animationFrame = requestAnimationFrame(animate);
    };

    const stop = () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }

      lastTime = null;
    };

    const syncAnimation = () => {
      const shouldAnimate =
        inView &&
        !document.hidden &&
        !reducedMotion.matches;

      if (shouldAnimate && !animationFrame) {
        animationFrame = requestAnimationFrame(animate);
      }

      if (!shouldAnimate) {
        stop();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncAnimation();
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(viewport);

    document.addEventListener(
      'visibilitychange',
      syncAnimation
    );

    reducedMotion.addEventListener(
      'change',
      syncAnimation
    );

    return () => {
      stop();
      observer.disconnect();

      document.removeEventListener(
        'visibilitychange',
        syncAnimation
      );

      reducedMotion.removeEventListener(
        'change',
        syncAnimation
      );
    };
  }, []);

  const moveTrack = (distance: number) => {
    const track = trackRef.current;

    if (!track) return;

    const halfWidth = track.scrollWidth / 2;

    if (halfWidth <= 0) return;

    positionRef.current =
      ((positionRef.current + distance) % halfWidth +
        halfWidth) %
      halfWidth;

    track.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
  };

  return (
    <section
      id="tech-stack"
      aria-labelledby="techstack-heading"
      className="relative bg-transparent py-20 text-[#FBDBAF] lg:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 sm:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{
            duration: 0.6,
            ease: 'easeOut',
          }}
        >
          <div className="mb-12 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5832E]">
              Technologies &amp; Tools
            </span>

            <div className="mt-5 flex items-center justify-center gap-3">
              <Code2 className="h-7 w-7 shrink-0 text-[#F5832E]" />

              <h2
                id="techstack-heading"
                className={`${orbitron.className} text-3xl font-medium uppercase tracking-[0.025em] text-white sm:text-4xl`}
              >
                Tech Stack
              </h2>
            </div>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#FBDBAF]/60 sm:text-base">
              Technologies and tools I&apos;ve worked with
              while building projects and exploring different
              areas of development.
            </p>

            <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-[#F5832E]" />
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => moveTrack(-SCROLL_STEP)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FBDBAF]/20 bg-[#171311] text-[#F5832E] transition-colors duration-300 hover:border-[#F5832E]/50 hover:bg-[#E07020]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5832E] sm:h-11 sm:w-11"
              aria-label="Scroll tech stack left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={viewportRef}
              className="relative min-w-0 flex-1 overflow-hidden py-3"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
              }}
              onMouseEnter={() => {
                pausedRef.current = true;
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
              }}
              onFocusCapture={() => {
                pausedRef.current = true;
              }}
              onBlurCapture={() => {
                pausedRef.current = false;
              }}
            >
              <div
                ref={trackRef}
                className="flex w-max"
              >
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex shrink-0 gap-4 pr-4"
                  >
                    {techStackItems.map((item) => {
                      const Icon = item.icon;

                      return (
                        <motion.div
                          key={`${copy}-${item.name}`}
                          whileHover={{
                            y: -4,
                            scale: 1.03,
                          }}
                          className="flex min-w-[180px] shrink-0 items-center gap-3 rounded-2xl border border-[#FBDBAF]/12 bg-[#171311] px-5 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-colors duration-300 hover:border-[#E07020]/50"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E07020]/20 bg-[#E07020]/10 text-[#F5832E]">
                            <Icon className="h-5 w-5" />
                          </div>

                          <span className="whitespace-nowrap text-sm font-medium text-[#FBDBAF]">
                            {item.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => moveTrack(SCROLL_STEP)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FBDBAF]/20 bg-[#171311] text-[#F5832E] transition-colors duration-300 hover:border-[#F5832E]/50 hover:bg-[#E07020]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5832E] sm:h-11 sm:w-11"
              aria-label="Scroll tech stack right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-7 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-[#FBDBAF]/35">
            Explore My Development Toolkit
          </p>
        </motion.div>
      </div>
    </section>
  );
}
