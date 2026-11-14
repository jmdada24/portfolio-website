
'use client';

import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import { GraduationCap, MapPin } from 'lucide-react';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

const educationData = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'University Of Mindanao',
    period: '2022 — Present',
    location: 'Davao City, Philippines',
    description:
      'Currently pursuing a degree in Computer Science while building practical experience through web development, UI/UX design, and software projects. My academic journey continues to strengthen my foundation in problem-solving, system thinking, and modern development practices.',
  },
  {
    degree: 'General Academic Strand',
    school: 'Mabini National High School',
    period: '2017 — 2019',
    location: 'Davao City, Philippines',
    description:
      'Completed senior high school under the General Academic Strand, which helped strengthen my communication, research, and analytical skills before pursuing Computer Science.',
  },
];

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative bg-transparent pb-20 pt-16 text-[#FBDBAF] lg:pb-24 lg:pt-20"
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
              Academic Background
            </span>

            <div className="mt-5 flex items-center justify-center gap-3">
              <GraduationCap className="h-7 w-7 shrink-0 text-[#F5832E]" />

              <h2
                id="education-heading"
                className={`${orbitron.className} text-3xl font-medium uppercase tracking-[0.025em] text-white sm:text-4xl`}
              >
                Education
              </h2>
            </div>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#FBDBAF]/60 sm:text-base">
              My academic foundation and continuous
              learning journey.
            </p>

            <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-[#F5832E]" />
          </div>

          <div className="relative ml-2 space-y-7 border-l border-[#F5832E]/30 pl-8">
            {educationData.map((item, index) => (
              <motion.div
                key={`${item.school}-${item.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  margin: '-60px',
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group relative rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/95 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-colors duration-300 hover:border-[#E07020]/45 sm:p-7"
              >
                <div className="absolute -left-[41px] top-8 h-4 w-4 rounded-full border-[3px] border-[#0B0B0B] bg-[#F5832E] shadow-[0_0_14px_rgba(245,131,46,0.3)]" />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-7 text-[#FBDBAF] sm:text-xl">
                      {item.degree}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-[#F5832E]">
                      {item.school}
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <span className="inline-block rounded-full border border-[#E07020]/30 bg-[#E07020]/10 px-3 py-1.5 font-mono text-[11px] font-medium text-[#F5832E]">
                      {item.period}
                    </span>

                    <div className="mt-3 flex items-center gap-1.5 text-xs text-[#FBDBAF]/50 sm:justify-end">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#FBDBAF]/10 pt-5">
                  <p className="text-sm leading-[1.85] text-[#FBDBAF]/65">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
