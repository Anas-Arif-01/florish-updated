'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function ProductGallery({
  title,
  image,
  gallery = [],
}: {
  title: string;
  image: string;
  gallery?: string[];
}) {
  const images = [image, ...gallery.filter((galleryImage) => galleryImage !== image)];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const mainImageButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const mainImageButton = mainImageButtonRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + images.length) % images.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      mainImageButton?.focus();
    };
  }, [images.length, isOpen]);

  const previousImage = () =>
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  const nextImage = () =>
    setActiveIndex((index) => (index + 1) % images.length);

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <button
            ref={mainImageButtonRef}
            type="button"
            className="group absolute inset-0 h-full w-full cursor-zoom-in"
            onClick={() => setIsOpen(true)}
            aria-label={`View ${title} image full size`}
          >
            <Image
              src={images[activeIndex]}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-black/60 px-3 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors group-hover:bg-black/75">
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              View Full Size
            </span>
          </button>
        </div>

        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((galleryImage, index) => (
              <button
                key={`${galleryImage}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${title} image ${index + 1}`}
                aria-pressed={activeIndex === index}
                className={`relative aspect-square overflow-hidden rounded-lg border bg-slate-100 ${
                  activeIndex === index
                    ? 'border-emerald-600 ring-2 ring-emerald-600/30'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <Image
                  src={galleryImage}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 25vw, 12vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
          <button
            type="button"
            aria-label="Close full-size image viewer"
            className="absolute inset-0 cursor-default bg-black/90 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image viewer`}
            onClick={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
            className="relative z-10 flex h-full max-h-screen w-full max-w-7xl flex-col items-center justify-center"
          >
            <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 p-2 text-white sm:p-4">
              <p aria-live="polite" className="rounded-full bg-black/50 px-3 py-1.5 text-sm">
                {activeIndex + 1} / {images.length}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close image viewer"
                className="rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative flex min-h-0 w-full flex-1 items-center justify-center"
              onClick={(event) => {
                if (event.target === event.currentTarget) setIsOpen(false);
              }}
            >
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={previousImage}
                  aria-label="Previous image"
                  className="absolute left-1 z-10 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-3 sm:p-3"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
              )}

              <div className="relative h-full max-h-[88vh] w-[92vw] max-w-[92vw]">
                <Image
                  src={images[activeIndex]}
                  alt={`${title} view ${activeIndex + 1}`}
                  fill
                  sizes="92vw"
                  className="object-contain"
                  priority
                />
              </div>

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-1 z-10 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-3 sm:p-3"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              )}
            </div>

            {images.length > 1 && (
              <div
                aria-label="Choose an image"
                className="flex max-w-full shrink-0 gap-2 overflow-x-auto px-2 py-3"
              >
                {images.map((galleryImage, index) => (
                  <button
                    key={`${galleryImage}-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={activeIndex === index}
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-md border-2 sm:h-16 sm:w-16 ${
                      activeIndex === index
                        ? 'border-white'
                        : 'border-white/30 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={galleryImage}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
