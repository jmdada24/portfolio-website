
import type { Metadata } from 'next';
import AboutMe from '@/components/pages/about/AboutMe';
import Education from '@/components/pages/about/Education';
import TechStack from '@/components/pages/about/TechStack';
import Experience from '@/components/pages/about/Experience';
import Organization from '@/components/pages/about/Organization';
import Certification from '@/components/pages/about/Certification';
import SpaceStars from '@/components/ui/SpaceStars';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'About | John Mhel Dalumpines',
  description:
    'Learn more about John Mhel Dalumpines, a developer specializing in UI/UX Design, Software Quality Assurance, Full-Stack Development, and AI-driven solutions.',
};

const ABOUT_STAR_COUNT = 85;

export default function AboutPage() {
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
            <SpaceStars count={ABOUT_STAR_COUNT} />
          </div>

          <div className="relative z-10">
            <AboutMe />
            <Education />
            <TechStack />
            <Experience />
            <Organization />
            <Certification />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
