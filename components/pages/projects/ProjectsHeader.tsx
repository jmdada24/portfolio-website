
'use client';

import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

export default function ProjectsHeader() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="relative bg-transparent pb-12 pt-36 text-[#FBDBAF] sm:pt-40 lg:pb-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 sm:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            ease: 'easeOut',
          }}
          className="text-center"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5832E]">
            My Project Work
          </span>

          <h1
            id="projects-heading"
            className={`${orbitron.className} mt-5 text-3xl font-medium uppercase leading-tight tracking-[0.025em] text-white sm:text-4xl lg:text-5xl`}
          >
            My <span className="text-[#FBDBAF]">Projects</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#FBDBAF]/65 sm:text-base">
            A collection of projects I&apos;ve built — from
            full-stack applications to UI/UX systems and
            AI-driven solutions. Explore each project to
            discover the work behind it.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-[#F5832E]" />
        </motion.div>
      </div>
    </section>
  );
}
