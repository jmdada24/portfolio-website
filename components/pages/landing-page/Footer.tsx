
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Orbitron } from 'next/font/google';
import {
  Github,
  Linkedin,
  Mail,
  Facebook,
  ArrowUpRight,
} from 'lucide-react';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/jmdada24',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/john-mhel-dalumpines-3853412a5/',
    icon: Linkedin,
  },
  {
    name: 'Email',
    href: 'mailto:jmdalumpines24@gmail.com',
    icon: Mail,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/jm.jayem.75',
    icon: Facebook,
  },
];

const quickLinks = [
  {
    name: 'Home',
    href: '/#home',
    section: 'home',
  },
  {
    name: 'About',
    href: '/about',
    section: null,
  },
  {
    name: 'Projects',
    href: '/#projects',
    section: 'projects',
  },
  {
    name: 'Contact',
    href: '/#contact',
    section: 'contact',
  },
];

export default function Footer() {
  const pathname = usePathname();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: string | null
  ) => {
    if (!section || pathname !== '/') return;

    const element = document.getElementById(section);

    if (!element) return;

    e.preventDefault();

    const offset = 80;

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
    <footer className="relative overflow-hidden border-t border-[#FBDBAF]/10 bg-[#080605] text-[#FBDBAF]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_at_50%_0%,rgba(224,112,32,0.06),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-8 pt-16 sm:pt-20">
        <div className="mb-14 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">

          <div className="flex flex-col items-start">
            <Link
              href="/"
              className={`${orbitron.className} inline-block text-3xl font-medium tracking-[0.06em] text-[#FBDBAF] transition-colors duration-300 hover:text-[#F5832E] sm:text-4xl`}
              aria-label="JMD - Back to Home"
            >
              JMD
            </Link>

            <div className="mt-4 h-[2px] w-10 rounded-full bg-[#F5832E]" />

            <p className="mt-5 max-w-[350px] text-sm leading-[1.85] text-[#FBDBAF]/60 sm:text-[15px]">
              Full-Stack Developer creating innovative
              and user-focused digital solutions.
            </p>

            <span className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FBDBAF]/35">
              Davao City, Philippines
            </span>
          </div>

          <div>
            <h4 className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F5832E]">
              Quick Links
            </h4>

            <nav aria-label="Footer navigation">
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={(e) =>
                        handleLinkClick(e, link.section)
                      }
                      className="group inline-flex items-center gap-2 text-sm font-medium text-[#FBDBAF]/65 transition-colors duration-300 hover:text-[#FBDBAF]"
                    >
                      <span>{link.name}</span>

                      <ArrowUpRight className="h-3.5 w-3.5 text-[#F5832E] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F5832E]">
              Connect
            </h4>

            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={
                      social.href.startsWith('http')
                        ? '_blank'
                        : undefined
                    }
                    rel={
                      social.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#FBDBAF]/15 bg-[#FBDBAF]/5 text-[#FBDBAF]/75 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5832E]/60 hover:bg-[#E07020]/15 hover:text-[#F5832E]"
                    aria-label={social.name}
                  >
                    <Icon
                      className="h-[18px] w-[18px]"
                      strokeWidth={1.8}
                    />
                  </a>
                );
              })}
            </div>

            <div className="mt-6">
              <a
                href="mailto:jmdalumpines24@gmail.com"
                className="break-all text-[13px] text-[#FBDBAF]/60 transition-colors duration-300 hover:text-[#F5832E]"
              >
                jmdalumpines24@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#FBDBAF]/10 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs leading-6 text-[#FBDBAF]/40 sm:text-[13px]">
              &copy; {new Date().getFullYear()} John Mhel
              Dalumpines. All rights reserved.
            </p>

            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBDBAF]/35">
              Designed &amp; Developed by JMD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
