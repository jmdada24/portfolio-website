
'use client';

import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import { Users, CalendarDays } from 'lucide-react';
import { organizations } from '@/lib/organization';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

export default function Organization() {
  return (
    <section
      id="organizations"
      aria-labelledby="organizations-heading"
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
              Community Involvement
            </span>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Users className="h-7 w-7 shrink-0 text-[#F5832E]" />

              <h2
                id="organizations-heading"
                className={`${orbitron.className} text-2xl font-medium uppercase leading-tight tracking-[0.025em] text-white sm:text-3xl lg:text-4xl`}
              >
                Student Organizations &amp; Volunteering
              </h2>
            </div>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#FBDBAF]/60 sm:text-base">
              Communities and initiatives where I continue
              to learn, contribute, and grow.
            </p>

            <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-[#F5832E]" />
          </div>

          <div className="grid items-stretch gap-5 md:grid-cols-2 lg:gap-6">
            {organizations.map((item, index) => (
              <motion.article
                key={`${item.name}-${index}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  margin: '-60px',
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -4 }}
                className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/90 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 hover:border-[#F5832E]/40 hover:shadow-[0_18px_40px_rgba(0,0,0,0.25)] sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 left-0 top-6 w-[2px] rounded-full bg-[#F5832E]/60 transition-colors duration-300 group-hover:bg-[#F5832E]"
                />

                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-[1.5] text-[#FBDBAF] sm:text-xl">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#F5832E]">
                    {item.role}
                  </p>
                </div>

                <p className="mt-5 flex-1 text-sm leading-[1.85] text-[#FBDBAF]/65">
                  {item.description}
                </p>

                <div className="mt-5 border-t border-[#FBDBAF]/10 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <CalendarDays className="h-4 w-4 shrink-0 text-[#F5832E]" />

                    <span className="font-mono text-[11px] leading-5 text-[#FBDBAF]/65 sm:text-xs">
                      {item.period}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
