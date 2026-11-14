
'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ImageIcon, Maximize2 } from 'lucide-react';
import ProjectImageModal from './ProjectImageModal';

type Props = {
  image?: string;
  alt: string;
  title: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
};

export default function ProjectImagePreview({
  image,
  alt,
  title,
  className = 'relative h-52 w-full overflow-hidden bg-[#211711] sm:h-56',
  imageClassName = 'object-cover transition-transform duration-500 group-hover:scale-105',
  sizes = '(min-width: 1280px) 31vw, (min-width: 768px) 46vw, 92vw',
}: Props) {
  const [open, setOpen] = useState(false);

  if (!image) {
    return (
      <div className={className}>
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#482512] via-[#271B14] to-[#14100D]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FBDBAF]/15 bg-[#100B08]/60 text-[#F5832E]">
            <ImageIcon className="h-5 w-5" />
          </div>

          <p className="mt-3 px-4 text-center text-xs font-medium text-[#FBDBAF]/65">
            Project Preview Coming Soon
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${className} group block text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F5832E]`}
        aria-label={`Open ${title} image preview`}
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          className={imageClassName}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBDBAF]/25 bg-[#100B08]/75 text-[#FBDBAF] opacity-100 backdrop-blur-sm transition-all duration-300 group-hover:border-[#F5832E]/60 group-hover:text-[#F5832E] sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>

      <ProjectImageModal
        image={image}
        alt={alt}
        title={title}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
