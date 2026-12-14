"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { basePath } from "@/lib/base-path";

export type Photo = { file: string; alt: string; wide?: boolean };

const srcFor = (photo: Photo) => `${basePath}/images/gallery/${photo.file}`;

export default function PhotoWall({ photos }: { photos: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => setIndex(i);
  const close = useCallback(() => setIndex(null), []);

  // `index` is the single source of truth: it opens and closes the native dialog.
  const isOpen = index !== null;
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);
  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  // Arrow keys move between photos; Escape goes through the dialog's cancel event.
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
        {photos.map((photo, i) => (
          <button
            key={photo.file}
            type="button"
            onClick={() => open(i)}
            aria-label={`View larger: ${photo.alt}`}
            className="group mb-4 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-2xl bg-[var(--forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
          >
            <Image
              src={srcFor(photo)}
              alt={photo.alt}
              width={1024}
              height={photo.wide ? 576 : 683}
              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              loading="lazy"
              className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          // Clicking the dark area around the photo closes the viewer.
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop) close();
        }}
        aria-label="Photo viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 text-cream backdrop:bg-black/60"
      >
        {current && (
          <div data-backdrop="true" className="relative flex h-full w-full items-center justify-center p-4 sm:p-12">
            {/* Plain <img> so it sizes to its natural shape; images are unoptimized in this static export anyway. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={srcFor(current)}
              alt={current.alt}
              className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20"
            >
              ×
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20 sm:left-4"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20 sm:right-4"
            >
              ›
            </button>
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm">
              {index! + 1} / {photos.length}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
