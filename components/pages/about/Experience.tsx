
'use client';

import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import { BriefcaseBusiness, CalendarDays } from 'lucide-react';
import { experience } from '@/lib/experience';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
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
          className="mb-14 text-center lg:mb-20"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5832E]">
            Professional Journey
          </span>

          <div className="mt-5 flex items-center justify-center gap-3">
            <BriefcaseBusiness className="h-7 w-7 shrink-0 text-[#F5832E] sm:h-8 sm:w-8" />

            <h2
              id="experience-heading"
              className={`${orbitron.className} text-3xl font-medium uppercase leading-tight tracking-[0.025em] text-white sm:text-4xl`}
            >
              Experience
            </h2>
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#FBDBAF]/60 sm:text-base">
            The experiences that have helped me build my
            skills, expand my perspective, and grow
            throughout my journey in technology.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-[#F5832E]" />
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-[11px] top-8 z-0 w-px bg-gradient-to-b from-[#F5832E]/10 via-[#F5832E]/70 to-[#F5832E]/15 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-10 lg:space-y-4">
            {experience.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={`${item.name}-${index}`}
                  className="relative grid grid-cols-1 items-start pl-9 lg:grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] lg:pl-0"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={{
                      opacity: 0,
                      scale: 0.4,
                    }}
                    whileInView={{
                      opacity: 1,
                      scale: 1,
                    }}
                    viewport={{
                      once: true,
                      margin: '-60px',
                    }}
                    transition={{
                      duration: 0.45,
                      delay: 0.15,
                    }}
                    className="absolute left-[4px] top-9 z-20 h-[15px] w-[15px] rounded-full border-[3px] border-[#0B0B0B] bg-[#F5832E] shadow-[0_0_14px_rgba(245,131,46,0.35)] lg:left-1/2 lg:-translate-x-1/2"
                  />

                  <motion.article
                    initial={{
                      opacity: 0,
                      x: isLeft ? -32 : 32,
                      y: 12,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      margin: '-60px',
                    }}
                    transition={{
                      duration: 0.65,
                      ease: 'easeOut',
                    }}
                    whileHover={{ y: -4 }}
                    className={`group relative min-w-0 rounded-[24px] border border-[#FBDBAF]/12 bg-[#171311]/95 p-5 shadow-[0_14px_35px_rgba(0,0,0,0.18)] transition-[border-color,box-shadow] duration-300 hover:border-[#F5832E]/45 hover:shadow-[0_20px_45px_rgba(0,0,0,0.28)] sm:p-7 lg:p-8 ${
                      isLeft
                        ? 'lg:col-start-1'
                        : 'lg:col-start-3'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#F5832E]/35 to-transparent"
                    />

                    <h3 className="text-xl font-semibold leading-[1.4] text-[#FBDBAF] sm:text-2xl">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-[#F5832E] sm:text-[15px]">
                      {item.role}
                    </p>

                    <div className="mt-6 border-t border-[#FBDBAF]/10 pt-5">
                      <p className="text-sm leading-[1.9] text-[#FBDBAF]/70 sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-[#FBDBAF]/10 pt-5">
                      <CalendarDays className="h-4 w-4 shrink-0 text-[#F5832E]" />

                      <span className="font-mono text-xs font-medium text-[#F6A56A]">
                        {item.period}
                      </span>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
