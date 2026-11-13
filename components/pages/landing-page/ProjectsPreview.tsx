
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import { ArrowRight, ImageIcon } from 'lucide-react';
import SectionGrid from '@/components/ui/SectionGrid';
import { projects } from '@/lib/projects';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

const featuredProjects = [...projects]
  .sort((a, b) => b.sortDate.localeCompare(a.sortDate))
  .slice(0, 3);

const BUTTON_WIDTH = 320;
const BUTTON_HEIGHT = 64;

export default function ProjectsPreview() {
  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="relative -mt-px overflow-hidden bg-gradient-to-b from-[#0B0B0B] via-[#0A0908] to-[#080808] px-6 pb-24 pt-24 text-[#FBDBAF] sm:pt-28 lg:pb-28 lg:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(224,112,32,0.10),transparent_33%),radial-gradient(circle_at_88%_78%,rgba(224,112,32,0.07),transparent_35%)]"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent, black 18%, black 85%, transparent)',
        }}
      />

      <SectionGrid opacity="opacity-[0.02]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{
            duration: 0.6,
            ease: 'easeOut',
          }}
          className="mb-12 text-center sm:mb-14"
        >
          <span className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5832E]">
            My Project Work
          </span>

          <h2
            id="featured-projects-heading"
            className={`${orbitron.className} text-3xl font-medium uppercase leading-tight tracking-[0.035em] text-white sm:text-4xl lg:text-5xl`}
          >
            Featured Projects
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#FBDBAF]/65 sm:text-base">
            A selection of my latest work, showcasing
            thoughtful design, full-stack development,
            and innovative digital solutions.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-[#F5832E] shadow-[0_0_16px_rgba(245,131,46,0.4)]" />
        </motion.div>

        <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: 'easeOut',
              }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Link
                href="/projects"
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/95 shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-[border-color,box-shadow] duration-300 hover:border-[#E07020]/55 hover:shadow-[0_18px_45px_rgba(0,0,0,0.36)]"
              >
                <div className="relative h-48 shrink-0 overflow-hidden bg-[#211711] sm:h-52">
                  {project.coverImage ? (
                    <Image
                      src={project.coverImage}
                      alt={
                        project.coverAlt ||
                        `${project.name} preview`
                      }
                      fill
                      sizes="(min-width: 1280px) 368px, (min-width: 768px) 46vw, 92vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#482512] via-[#271B14] to-[#14100D]">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FBDBAF]/15 bg-[#100B08]/60 text-[#F5832E]">
                        <ImageIcon className="h-5 w-5" />
                      </div>

                      <p className="mt-3 px-4 text-center text-xs font-medium text-[#FBDBAF]/65">
                        Project Preview Coming Soon
                      </p>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                  <div className="absolute right-4 top-4 rounded-full border border-[#FBDBAF]/20 bg-[#100B08]/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FBDBAF] backdrop-blur-md">
                    {project.category}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <h3
                      className={`${orbitron.className} min-w-0 flex-1 text-[15px] font-medium leading-[1.5] tracking-[0.01em] text-[#FBDBAF] transition-colors duration-300 group-hover:text-[#F5832E] sm:text-[16px]`}
                    >
                      {project.name}
                    </h3>

                    <span className="shrink-0 font-mono text-[11px] text-[#FBDBAF]/45">
                      {project.year}
                    </span>
                  </div>

                  <p className="mb-5 text-[13px] leading-[1.75] text-[#FBDBAF]/65">
                    {project.shortDescription}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies
                      .slice(0, 4)
                      .map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#FBDBAF]/12 bg-[#FBDBAF]/5 px-2.5 py-1.5 font-mono text-[10px] text-[#FBDBAF]/75"
                        >
                          {tech}
                        </span>
                      ))}

                    {project.technologies.length > 4 && (
                      <span className="rounded-md border border-[#E07020]/25 bg-[#E07020]/10 px-2.5 py-1.5 font-mono text-[10px] text-[#F5832E]">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#FBDBAF]/10 pt-4">
                    <span className="text-xs font-semibold tracking-[0.025em] text-[#F5832E] transition-colors group-hover:text-[#FBDBAF]">
                      View in Projects
                    </span>

                    <ArrowRight className="h-4 w-4 text-[#F5832E] transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.55,
            delay: 0.15,
          }}
          className="mt-12 flex justify-center"
        >
          <Link
            href="/projects"
            style={{
              width: BUTTON_WIDTH,
              height: BUTTON_HEIGHT,
            }}
            className="inline-flex max-w-60 items-center justify-center gap-3 rounded-full border border-[#FBDBAF] bg-[#FBDBAF] px-6 text-lg font-semibold text-[#7C2D05] shadow-[0_5px_18px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            View All Projects
            <ArrowRight className="h-5 w-5 shrink-0" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
