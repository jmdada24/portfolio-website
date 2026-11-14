
'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

type Props = {
  image: string;
  alt: string;
  title: string;
  open: boolean;
  onClose: () => void;
};

export default function ProjectImageModal({
  image,
  alt,
  title,
  open,
  onClose,
}: Props) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#080605]/95 px-3 py-6 backdrop-blur-md sm:px-6"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 18,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 18,
              scale: 0.98,
            }}
            transition={{
              duration: 0.25,
              ease: 'easeOut',
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-6xl overflow-hidden rounded-[20px] border border-[#FBDBAF]/15 bg-[#171311] shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#FBDBAF]/10 px-4 py-3 sm:px-6 sm:py-4">
              <p className="min-w-0 truncate text-sm font-semibold text-[#FBDBAF] sm:text-base">
                {title}
              </p>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FBDBAF]/15 bg-[#100D0B] text-[#FBDBAF]/70 transition-colors duration-300 hover:border-[#F5832E]/50 hover:text-[#F5832E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5832E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-[65dvh] min-h-[240px] bg-[#080808] sm:h-[75dvh]">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 1100px"
                className="object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
