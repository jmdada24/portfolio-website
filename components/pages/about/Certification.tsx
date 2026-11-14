
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import { Award, ExternalLink } from 'lucide-react';
import { certificates } from '@/lib/certificate';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

export default function Certification() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative bg-transparent pb-28 pt-20 text-[#FBDBAF] lg:pb-32 lg:pt-24"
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
              Learning &amp; Achievements
            </span>

            <div className="mt-5 flex items-center justify-center gap-3">
              <Award className="h-7 w-7 shrink-0 text-[#F5832E]" />

              <h2
                id="certifications-heading"
                className={`${orbitron.className} text-3xl font-medium uppercase tracking-[0.025em] text-white sm:text-4xl`}
              >
                Certificates
              </h2>
            </div>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#FBDBAF]/60 sm:text-base">
              Certifications and learning milestones that
              reflect my continuous growth.
            </p>

            <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-[#F5832E]" />
          </div>

          <div className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {certificates.map((cert, index) => {
              const card = (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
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
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/95 shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-[border-color,box-shadow] duration-300 hover:border-[#E07020]/45 hover:shadow-[0_18px_40px_rgba(0,0,0,0.25)]"
                >
                  <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#211711]">
                    {cert.image ? (
                      <Image
                        src={cert.image}
                        alt={cert.imageAlt || cert.name}
                        width={800}
                        height={500}
                        sizes="(min-width: 1720px) 490px, (min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#271B14] to-[#100D0B]">
                        <div className="flex flex-col items-center gap-3 text-[#FBDBAF]/50">
                          <Award className="h-8 w-8 text-[#F5832E]/60" />

                          <span className="text-sm font-medium">
                            Certificate Preview
                          </span>
                        </div>
                      </div>
                    )}

                    {cert.href && (
                      <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[#FBDBAF]/20 bg-[#100B08]/80 text-[#FBDBAF] opacity-100 backdrop-blur-sm transition-colors duration-300 group-hover:border-[#F5832E]/50 group-hover:text-[#F5832E] sm:opacity-0 sm:group-hover:opacity-100">
                        <ExternalLink className="h-4 w-4" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-base font-semibold leading-7 text-[#FBDBAF] transition-colors duration-300 group-hover:text-[#F5832E] sm:text-lg">
                      {cert.name}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-[#F5832E]">
                      {cert.issuer}
                    </p>

                    <div className="mt-auto border-t border-[#FBDBAF]/10 pt-4">
                      <p className="font-mono text-[11px] text-[#FBDBAF]/55">
                        Issued: {cert.issuedOn}
                      </p>

                      {cert.credentialId && (
                        <p className="mt-2 break-words font-mono text-[11px] leading-5 text-[#FBDBAF]/45">
                          Credential ID: {cert.credentialId}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );

              if (cert.href) {
                return (
                  <a
                    key={cert.slug}
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5832E]"
                  >
                    {card}
                  </a>
                );
              }

              return (
                <div key={cert.slug} className="h-full">
                  {card}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
