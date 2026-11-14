
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import {
  ArrowRight,
  ExternalLink,
  Github,
  Figma,
} from 'lucide-react';
import type { Project } from '@/lib/projects';
import ProjectImagePreview from './ProjectImagePreview';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

type Props = {
  project: Project;
  index: number;
};

export default function ProjectCard({
  project,
  index,
}: Props) {
  const hasDemo =
    !!project.demo && project.demo !== '#';

  const hasGithub =
    !!project.github && project.github !== '#';

  const hasFigma =
    !!project.figma && project.figma !== '#';

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        margin: '-60px',
      }}
      transition={{
        duration: 0.55,
        delay: Math.min(index, 6) * 0.06,
        ease: 'easeOut',
      }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/95 shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-[border-color,box-shadow] duration-300 hover:border-[#E07020]/55 hover:shadow-[0_18px_45px_rgba(0,0,0,0.30)]">
        <div className="relative">
          <ProjectImagePreview
            image={project.coverImage}
            alt={
              project.coverAlt ||
              `${project.name} preview`
            }
            title={project.name}
            className="relative h-52 w-full overflow-hidden bg-[#211711] sm:h-56"
            sizes="(min-width: 1280px) 31vw, (min-width: 768px) 46vw, 92vw"
          />

          <div className="pointer-events-none absolute right-4 top-4 z-10 rounded-full border border-[#FBDBAF]/20 bg-[#100B08]/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FBDBAF] backdrop-blur-sm">
            {project.category}
          </div>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="group flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F5832E]"
        >
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <h3
                className={`${orbitron.className} min-w-0 flex-1 text-[15px] font-medium leading-[1.6] text-[#FBDBAF] transition-colors duration-300 group-hover:text-[#F5832E] sm:text-[16px]`}
              >
                {project.name}
              </h3>

              <span className="shrink-0 font-mono text-[11px] text-[#FBDBAF]/45">
                {project.year}
              </span>
            </div>

            <p className="mb-5 text-[13px] leading-[1.85] text-[#FBDBAF]/65">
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
                Read Project Story
              </span>

              <ArrowRight className="h-4 w-4 text-[#F5832E] transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </Link>

        {(hasDemo || hasGithub || hasFigma) && (
          <div className="flex flex-wrap gap-2 border-t border-[#FBDBAF]/10 px-5 pb-5 pt-4 sm:px-6">
            {hasDemo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#F5832E] bg-[#F5832E] px-4 text-xs font-semibold text-[#170C06] transition-colors duration-300 hover:bg-[#FFA25E]"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}

            {hasGithub && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#FBDBAF]/20 bg-[#100D0B] px-4 text-xs font-medium text-[#FBDBAF] transition-colors duration-300 hover:border-[#F5832E]/50 hover:text-[#F5832E]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            )}

            {hasFigma && (
              <a
                href={project.figma}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#FBDBAF]/20 bg-[#100D0B] px-4 text-xs font-medium text-[#FBDBAF] transition-colors duration-300 hover:border-[#F5832E]/50 hover:text-[#F5832E]"
              >
                <Figma className="h-4 w-4" />
                Figma
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
