
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import { MapPin, GraduationCap } from 'lucide-react';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

export default function AboutMe() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-transparent pb-16 pt-36 text-[#FBDBAF] sm:pt-40 lg:pb-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 sm:px-10 lg:px-20">
        <div className="grid items-center gap-12 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              ease: 'easeOut',
            }}
            className="mx-auto w-full max-w-[340px] lg:mx-8"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-[#F6A56A]/20">
             
            <Image
              src="/assets/images/jm-image-about.webp"
              alt="John Mhel Dalumpines"
              fill
              priority
              unoptimized
              sizes="(min-width: 400px) 340px, calc(100vw - 48px)"
              className="object-cover object-center"
            />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: 'easeOut',
            }}
            className="min-w-0"
          >
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#FBDBAF]/75">
              Get to Know Me
            </span>

            <h1
              id="about-heading"
              className={`${orbitron.className} mt-5 text-[clamp(2rem,4.4vw,3.5rem)] font-medium uppercase leading-[1.2] tracking-[0.015em] text-white`}
            >
              John Mhel

              <span className="block text-[#FBDBAF]">
                Dalumpines
              </span>
            </h1>

            <div className="mt-6 h-[2px] w-14 rounded-full bg-[#F5832E]" />

            <div className="mt-7 w-full space-y-5 text-sm leading-[1.9] text-[#FBDBAF]/80 sm:text-[15px]">
              <p>
                A passionate developer from Davao City,
                Philippines, with a strong interest in UI/UX
                Design, Software Quality Assurance, and
                Full-Stack Development. I enjoy transforming
                complex ideas into intuitive, visually
                appealing, and reliable digital experiences
                while exploring emerging technologies and
                AI-driven solutions.
              </p>

              <p>
                I combine design thinking, development, and
                quality assurance to build applications that
                are functional, user-centered, and
                thoughtfully crafted. My goal is to
                continuously refine my skills and create
                meaningful digital solutions that balance
                usability, performance, and innovation.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
              <div className="flex items-center gap-3">
                <MapPin
                  className="h-5 w-5 shrink-0 text-[#F5832E]"
                  strokeWidth={2}
                />
                <span className="text-sm font-normal text-[#FBDBAF]/70 sm:text-base">
                  Davao City, Philippines
                </span>
              </div>

              <div className="flex items-center gap-3">
                <GraduationCap
                  className="h-5 w-5 shrink-0 text-[#F5832E]"
                  strokeWidth={2}
                />
                <span className="text-sm font-normal text-[#FBDBAF]/70 sm:text-base">
                  BS Computer Science
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
