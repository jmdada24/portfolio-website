
import type { Metadata } from 'next';
import ProjectsHeader from '@/components/pages/projects/ProjectsHeader';
import ProjectsGrid from '@/components/pages/projects/ProjectsGrid';
import SpaceStars from '@/components/ui/SpaceStars';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Projects | John Mhel Dalumpines',
  description:
    'Explore projects built by John Mhel Dalumpines, including full-stack applications, UI/UX design systems, and AI-driven solutions.',
};

const PROJECT_STAR_COUNT = 85;

export default function ProjectsPage() {
  return (
    <>
      <main className="min-h-screen bg-[#0B0B0B] text-[#FBDBAF]">
        <div
          className="relative isolate overflow-hidden"
          style={{
            background: `linear-gradient(
              to bottom,
              #0B0B0B 0%,
              #0B0B0B 30%,
              #0C0C0D 60%,
              #0A0909 82%,
              #080605 100%
            )`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-30"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent, black 10%, black 88%, transparent)',
            }}
          >
            <SpaceStars count={PROJECT_STAR_COUNT} />
          </div>

          <div className="relative z-10">
            <ProjectsHeader />
            <ProjectsGrid />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
