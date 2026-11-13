
'use client';

import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { Orbitron } from 'next/font/google';
import { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import SectionGrid from '@/components/ui/SectionGrid';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

const contactInfo = [
  {
    label: 'Email',
    value: 'jmdalumpines24@gmail.com',
    href: 'mailto:jmdalumpines24@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '09264215680',
    href: 'tel:+639264215680',
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'John Mhel Dalumpines',
    href: 'https://www.linkedin.com/in/john-mhel-dalumpines-3853412a5/',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'jmdada24',
    href: 'https://github.com/jmdada24',
    icon: Github,
  },
  {
    label: 'Location',
    value: 'Davao City, Philippines',
    href: '',
    icon: MapPin,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');

  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status === 'sending') return;

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setStatusMessage(
        'Email service is not configured yet. Please use the email link for now.'
      );
      return;
    }

    try {
      setStatus('sending');
      setStatusMessage('');

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          to_email: 'jmdalumpines24@gmail.com',
        },
        {
          publicKey,
        }
      );

      setStatus('success');

      setStatusMessage(
        'Message sent successfully. Thank you for reaching out.'
      );

      setFormData({
        name: '',
        email: '',
        message: '',
      });

      window.setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 4000);
    } catch {
      setStatus('error');

      setStatusMessage(
        'Something went wrong while sending. Please try again or use the email link.'
      );
    }
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative -mt-px overflow-hidden bg-gradient-to-b from-[#080808] via-[#0A0908] to-[#080605] px-6 pb-24 pt-20 text-[#FBDBAF] sm:pt-24 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_35%,rgba(224,112,32,0.08),transparent_35%),radial-gradient(circle_at_90%_75%,rgba(224,112,32,0.06),transparent_35%)]"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
        }}
      />

      <SectionGrid opacity="opacity-[0.016]" />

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
            Let&apos;s Connect
          </span>

          <h2
            id="contact-heading"
            className={`${orbitron.className} text-3xl font-medium uppercase leading-tight tracking-[0.035em] text-white sm:text-4xl lg:text-5xl`}
          >
            Get in Touch
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#FBDBAF]/65 sm:text-base">
            I&apos;m open to freelance work, internships,
            collaborations, and full-time opportunities.
            Let&apos;s build something meaningful together.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-[#F5832E] shadow-[0_0_16px_rgba(245,131,46,0.4)]" />
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.55,
              ease: 'easeOut',
            }}
            className="h-full rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/95 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-colors duration-300 hover:border-[#E07020]/35 sm:p-7"
          >
            <h3
              className={`${orbitron.className} text-lg font-medium tracking-[0.02em] text-[#FBDBAF] sm:text-xl`}
            >
              Contact Info
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#FBDBAF]/60">
              Feel free to reach out through any of these
              channels.
            </p>

            <div className="mt-7 space-y-3">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                const content = (
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center gap-4 rounded-xl border border-[#FBDBAF]/12 bg-[#100D0B]/85 p-4 transition-[border-color,background-color] duration-300 hover:border-[#E07020]/45 hover:bg-[#211710]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E07020]/25 bg-[#E07020]/10 text-[#F5832E] transition-colors duration-300 group-hover:border-[#E07020]/50 group-hover:bg-[#E07020]/15">
                      <Icon
                        className="h-[18px] w-[18px]"
                        strokeWidth={1.8}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FBDBAF]/45">
                        {item.label}
                      </p>

                      <p className="mt-1 break-words text-[13px] font-medium leading-5 text-[#FBDBAF] sm:text-sm">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                );

                if (!item.href) {
                  return (
                    <div key={item.label}>
                      {content}
                    </div>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.href.startsWith('http')
                        ? '_blank'
                        : undefined
                    }
                    rel={
                      item.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5832E]"
                  >
                    {content}
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.55,
              ease: 'easeOut',
            }}
            className="h-full rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/95 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-colors duration-300 hover:border-[#E07020]/35 sm:p-7"
          >
            <h3
              className={`${orbitron.className} text-lg font-medium tracking-[0.02em] text-[#FBDBAF] sm:text-xl`}
            >
              Send a Message
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#FBDBAF]/60">
              Tell me about your project, idea, or
              opportunity.
            </p>

            <form
              onSubmit={handleSubmit}
              aria-busy={status === 'sending'}
              className="mt-7 space-y-5"
            >
              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-xs font-medium tracking-[0.04em] text-[#FBDBAF]/80"
                >
                  Full Name
                </Label>

                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  required
                  className="h-12 rounded-xl border-[#FBDBAF]/15 bg-[#100D0B] px-4 text-sm text-[#FBDBAF] placeholder:text-[#FBDBAF]/35 focus-visible:border-[#F5832E]/60 focus-visible:ring-[#F5832E]/20"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-xs font-medium tracking-[0.04em] text-[#FBDBAF]/80"
                >
                  Email Address
                </Label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="johndoe@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  required
                  className="h-12 rounded-xl border-[#FBDBAF]/15 bg-[#100D0B] px-4 text-sm text-[#FBDBAF] placeholder:text-[#FBDBAF]/35 focus-visible:border-[#F5832E]/60 focus-visible:ring-[#F5832E]/20"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="message"
                  className="text-xs font-medium tracking-[0.04em] text-[#FBDBAF]/80"
                >
                  Message
                </Label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="What's on your mind?"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  required
                  className="flex w-full resize-y rounded-xl border border-[#FBDBAF]/15 bg-[#100D0B] px-4 py-3 text-sm leading-6 text-[#FBDBAF] outline-none transition-[border-color,box-shadow] placeholder:text-[#FBDBAF]/35 focus-visible:border-[#F5832E]/60 focus-visible:ring-2 focus-visible:ring-[#F5832E]/20"
                />
              </div>

              <Button
                type="submit"
                disabled={status === 'sending'}
                className="mt-2 h-12 w-full rounded-xl border border-[#F5832E] bg-[#F5832E] text-sm font-semibold tracking-[0.03em] text-[#170C06] shadow-[0_6px_20px_rgba(224,112,32,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFA25E] hover:text-[#170C06] hover:shadow-[0_10px_24px_rgba(224,112,32,0.24)] focus-visible:ring-[#F5832E]/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'success' ? (
                  <span className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Message Sent
                  </span>
                ) : status === 'sending' ? (
                  <span className="flex items-center justify-center gap-2">
                    <Send className="h-4 w-4" />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Send className="h-4 w-4" />
                    Send Message
                  </span>
                )}
              </Button>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border px-4 py-3 text-sm leading-6 ${
                    status === 'error'
                      ? 'border-red-400/25 bg-red-400/10 text-red-200'
                      : 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200'
                  }`}
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
