
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Orbitron } from 'next/font/google';
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  Github,
  Figma,
  Target,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import Footer from '@/components/Footer';
import SpaceStars from '@/components/ui/SpaceStars';
import ProjectImagePreview from '@/components/pages/projects/ProjectImagePreview';
import { projects } from '@/lib/projects';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {
      title: 'Project Not Found | John Mhel Dalumpines',
    };
  }

  return {
    title: `${project.name} | John Mhel Dalumpines`,
    description: project.shortDescription,
  };
}

export default async function ProjectStoryPage({
  params,
}: Props) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const hasDemo =
    !!project.demo && project.demo !== '#';

  const hasGithub =
    !!project.github && project.github !== '#';

  const hasFigma =
    !!project.figma && project.figma !== '#';

  const storySections = [
    {
      title: 'Problem',
      description: project.problem,
      icon: Target,
    },
    {
      title: 'Solution',
      description: project.solution,
      icon: Lightbulb,
    },
    {
      title: 'Outcome',
      description: project.outcome,
      icon: CheckCircle2,
    },
  ].filter((section) => Boolean(section.description));

  return (
    <>
      <main className="min-h-screen bg-[#0B0B0B] text-[#FBDBAF]">
        <div
          className="relative isolate overflow-hidden"
          style={{
            background: `linear-gradient(
              to bottom,
              #0B0B0B 0%,
              #0B0B0B 25%,
              #0C0C0D 55%,
              #0A0909 80%,
              #080605 100%
            )`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-30"
            style={{
              maskImage: `linear-gradient(
                to bottom,
                transparent 0%,
                black 7%,
                black 90%,
                transparent 100%
              )`,
            }}
          >
            <SpaceStars count={65} />
          </div>

          <div className="relative z-10">
            <section className="pb-10 pt-32 sm:pt-36 lg:pb-12">
              <div className="mx-auto w-full max-w-[1720px] px-6 sm:px-10 lg:px-20">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#FBDBAF]/60 transition-colors duration-300 hover:text-[#F5832E]"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  Back to Projects
                </Link>

                <div className="mt-10 max-w-5xl">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5832E]">
                    Project Case Study
                  </span>

                  <h1
                    className={`${orbitron.className} mt-5 text-3xl font-medium uppercase leading-[1.3] tracking-[0.025em] text-white sm:text-4xl lg:text-5xl`}
                  >
                    {project.name}
                  </h1>
                </div>
              </div>
            </section>

            {project.coverImage && (
              <section
                aria-label={`${project.name} image preview`}
              >
                <div className="mx-auto w-full max-w-[1720px] px-6 sm:px-10 lg:px-20">
                  <ProjectImagePreview
                    image={project.coverImage}
                    alt={
                      project.coverAlt ||
                      `${project.name} preview`
                    }
                    title={project.name}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311] shadow-[0_18px_50px_rgba(0,0,0,0.22)] sm:aspect-video lg:rounded-[24px]"
                    imageClassName="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(min-width: 1720px) 1560px, (min-width: 1024px) 85vw, 100vw"
                  />
                </div>
              </section>
            )}

            <section
              aria-label="Project overview"
              className="py-10 sm:py-12 lg:py-14"
            >
              <div className="mx-auto w-full max-w-[1720px] px-6 sm:px-10 lg:px-20">
                <div className="max-w-4xl">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5832E]">
                    Overview
                  </span>

                  <p className="mt-4 text-sm leading-[1.95] text-[#FBDBAF]/70 sm:text-base">
                    {project.shortDescription}
                  </p>
                </div>
              </div>
            </section>

            <section className="pb-24 lg:pb-32">
              <div className="mx-auto w-full max-w-[1720px] px-6 sm:px-10 lg:px-20">
                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:gap-8">
                  <div className="space-y-6">
                    {storySections.map((section) => {
                      const Icon = section.icon;

                      return (
                        <article
                          key={section.title}
                          className="group rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/90 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 hover:border-[#F5832E]/35 hover:shadow-[0_18px_40px_rgba(0,0,0,0.24)] sm:p-8"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F5832E]/25 bg-[#F5832E]/10 text-[#F5832E]">
                              <Icon className="h-5 w-5" />
                            </div>

                            <h2
                              className={`${orbitron.className} text-lg font-medium uppercase tracking-[0.025em] text-[#FBDBAF] sm:text-xl`}
                            >
                              {section.title}
                            </h2>
                          </div>

                          <div className="mt-5 h-px w-full bg-[#FBDBAF]/10" />

                          <p className="mt-5 text-sm leading-[1.95] text-[#FBDBAF]/70 sm:text-[15px]">
                            {section.description}
                          </p>
                        </article>
                      );
                    })}
                  </div>

                  <aside className="rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/90 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.14)] sm:p-8">
                    <div className="flex items-center gap-3">
                      <div className="h-6 w-[3px] rounded-full bg-[#F5832E]" />

                      <h2
                        className={`${orbitron.className} text-lg font-medium uppercase tracking-[0.025em] text-[#FBDBAF] sm:text-xl`}
                      >
                        Project Info
                      </h2>
                    </div>

                    <div className="mt-7 space-y-6">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FBDBAF]/45">
                          Project Date
                        </p>

                        <div className="mt-3 flex items-center gap-2">
                          <CalendarDays className="h-4 w-4 text-[#F5832E]" />

                          <p className="text-sm text-[#FBDBAF]">
                            {project.year}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-[#FBDBAF]/10 pt-6">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FBDBAF]/45">
                          Category
                        </p>

                        <p className="mt-3 text-sm text-[#FBDBAF]">
                          {project.category}
                        </p>
                      </div>

                      <div className="border-t border-[#FBDBAF]/10 pt-6">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FBDBAF]/45">
                          Technologies &amp; Tools
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[#FBDBAF]/12 bg-[#FBDBAF]/5 px-3 py-1.5 font-mono text-[11px] text-[#FBDBAF]/75"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {(hasDemo || hasGithub || hasFigma) && (
                        <div className="border-t border-[#FBDBAF]/10 pt-6">
                          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FBDBAF]/45">
                            Project Links
                          </p>

                          <div className="flex flex-wrap gap-3">
                            {hasDemo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#F5832E] bg-[#F5832E] px-4 text-sm font-semibold text-[#170C06] transition-colors duration-300 hover:bg-[#FFA25E]"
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
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#FBDBAF]/20 bg-[#100D0B] px-4 text-sm font-medium text-[#FBDBAF] transition-colors duration-300 hover:border-[#F5832E]/50 hover:text-[#F5832E]"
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
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#FBDBAF]/20 bg-[#100D0B] px-4 text-sm font-medium text-[#FBDBAF] transition-colors duration-300 hover:border-[#F5832E]/50 hover:text-[#F5832E]"
                              >
                                <Figma className="h-4 w-4" />
                                Figma
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </aside>
                </div>

                <div className="mt-12 border-t border-[#FBDBAF]/10 pt-7">
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#F5832E] transition-colors duration-300 hover:text-[#FBDBAF]"
                  >
                    <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    Back to All Projects
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
