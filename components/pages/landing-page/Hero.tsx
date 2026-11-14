
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Layers3,
  ShieldCheck,
} from 'lucide-react';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

const PORTRAIT_SRC = '/assets/images/jm-image.png';

const PORTRAIT_OFFSET_X = 0;
const PORTRAIT_OFFSET_Y = 0;
const PORTRAIT_SCALE = 1.3;

const expertise = [
  { icon: Layers3, label: 'UI/UX' },
  { icon: ShieldCheck, label: 'Software QA' },
  { icon: Code2, label: 'Full-Stack' },
];

const specs = [
  { label: 'Role', value: 'Full-Stack Developer' },
  { label: 'Nerve', value: 'React • Next.js • Laravel' },
  { label: 'Focus', value: 'UI/UX • QA • AI Solutions' },
  { label: 'Base', value: 'Davao City, Philippines' },
];

function Portrait({
  className = '',
}: {
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <Image
        src={PORTRAIT_SRC}
        alt="Portrait of John Mhel Dalumpines"
        fill
        priority
        sizes="(min-width: 1024px) 70vw, 100vw"
        className="object-contain object-bottom"
        style={{
          transform: `translate(${PORTRAIT_OFFSET_X}px, ${PORTRAIT_OFFSET_Y}px) scale(${PORTRAIT_SCALE})`,
          transformOrigin: 'center bottom',
        }}
      />
    </div>
  );
}

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);

    if (!element) return;

    const offset = 88;

    const top =
      element.getBoundingClientRect().top +
      window.scrollY -
      offset;

    window.scrollTo({
      top,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#C45A18] text-[#FBDBAF]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_38%,#df7125_0%,#b85017_50%,#49220f_100%)]"
      />

      <motion.div
        initial={{
          opacity: 0,
          scale: 1.05,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.15,
          ease: 'easeOut',
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] hidden h-[90svh] lg:flex lg:items-end lg:justify-center"
      >
        <Portrait className="h-full w-[min(70vw,1000px)]" />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_40%,transparent_20%,rgba(18,9,4,0.48)_100%)]"
      />

      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background: `linear-gradient(
            to bottom,
            transparent 38%,
            rgba(11, 11, 11, 0.08) 50%,
            rgba(11, 11, 11, 0.32) 65%,
            rgba(11, 11, 11, 0.82) 85%,
            #0B0B0B 100%
          )`,
        }}
      />


      <div className="relative z-[5] mx-auto flex min-h-[100svh] w-full max-w-[1720px] flex-col px-6 pb-10 pt-28 sm:px-10 sm:pt-32 lg:px-12 lg:pb-14 lg:pt-28">
        <div className="relative z-10 w-full max-w-[535px]">
          <motion.div
            initial={{
              opacity: 0,
              y: 16,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.55,
              delay: 0.1,
            }}
            className="mb-3 flex items-center"
          >
            <span className="text-sm tracking-[0.04em] text-[#FBDBAF]/75">
              Hi, I&apos;m
            </span>
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 28,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.75,
              delay: 0.2,
            }}
            className={`${orbitron.className} text-[clamp(1.85rem,5.5vw,3.75rem)] leading-[1.13] font-medium tracking-[0.015em] text-[#FBDBAF] uppercase drop-shadow-[0_3px_20px_rgba(0,0,0,0.3)] lg:text-[clamp(2.5rem,3.7vw,4rem)]`}
          >
            <span className="block">
              John Mhel
            </span>

            <span className="block">
              Dalumpines
            </span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 18,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.65,
              delay: 0.42,
            }}
            className="mt-7 max-w-[420px] text-sm leading-[1.75] text-[#FBDBAF]/80 sm:text-[15px]"
          >
            Developer specializing in UI/UX Design,
            Software Quality Assurance, Full-Stack
            Development, and AI-driven solutions. I build
            intuitive, scalable, and reliable digital
            experiences that combine thoughtful design,
            seamless functionality, and modern technology.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 16,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.57,
            }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#FBDBAF] bg-[#FBDBAF] px-6 text-sm font-semibold text-[#7C2D05] shadow-[0_5px_20px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_9px_25px_rgba(0,0,0,0.3)]"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="/assets/files/john-mhel-dalumpines-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#FBDBAF]/55 bg-[#160c08]/45 px-6 text-sm font-medium text-[#FBDBAF] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#FBDBAF] hover:bg-[#FBDBAF]/15"
            >
              View Resume
            </a>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 14,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.72,
            }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            {expertise.map(({ icon: Icon, label }) => (
              <motion.div
                key={label}
                whileHover={{ y: -3 }}
                className="flex items-center gap-2 rounded-full border border-[#FBDBAF]/35 bg-[#100b08]/45 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.07em] text-[#FBDBAF] backdrop-blur-md transition-colors hover:border-[#FBDBAF]/75 hover:bg-[#FBDBAF]/10 sm:text-[11px]"
              >
                <Icon className="h-3.5 w-3.5 text-[#F5832E]" />
                {label}
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.5,
          }}
          className="relative z-[3] mx-auto mt-8 flex h-[320px] w-full max-w-[480px] items-end justify-center sm:h-[420px] lg:hidden"
        >
          <Portrait className="h-full w-full" />
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.85,
          }}
          className="relative z-20 mt-6 w-full rounded-2xl border border-[#FBDBAF]/15 bg-[#100b09]/75 px-5 py-5 shadow-[0_16px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:max-w-[360px] lg:absolute lg:right-12 lg:bottom-12 lg:mt-0"
        >
          <h2
            className={`${orbitron.className} mb-4 text-[11px] font-medium uppercase tracking-[0.1em] text-[#FBDBAF]`}
          >
            Operative Specs
          </h2>

          <div>
            {specs.map((spec, index) => (
              <div
                key={spec.label}
                className={`flex items-start justify-between gap-4 py-2.5 ${
                  index > 0
                    ? 'border-t border-[#FBDBAF]/12'
                    : ''
                }`}
              >
                <span className="shrink-0 text-[10px] uppercase tracking-[0.1em] text-[#FBDBAF]/50 sm:text-[11px]">
                  {spec.label}
                </span>

                <span className="text-right text-xs leading-5 text-[#FBDBAF] sm:text-[13px]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
          delay: 1.1,
        }}
        onClick={() => scrollToSection('projects')}
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#FBDBAF]/75 transition-colors hover:text-[#FBDBAF] lg:flex"
        aria-label="Scroll to projects"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.18em]">
          Explore Projects
        </span>

        <motion.div
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
