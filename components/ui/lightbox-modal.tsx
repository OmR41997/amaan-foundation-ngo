"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  title?: string;
  category?: string;
  currentIndex?: number;
  totalCount?: number;
  onPrev?: () => void;
  onNext?: () => void;
  closeLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  dialogId?: string;
}

/**
 * Centralized single-image lightbox viewer shared across gallery, Amaan's Story, and home views.
 */
export function LightboxModal({
  isOpen,
  onClose,
  imageSrc,
  title,
  category,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  closeLabel = "Close",
  prevLabel = "Previous image",
  nextLabel = "Next image",
  dialogId,
}: LightboxModalProps) {
  const touchStartXRef = useRef<number | null>(null);
  const active = isOpen && Boolean(imageSrc);

  const hasNavigation = typeof totalCount === "number" ? totalCount > 1 : Boolean(onPrev || onNext);
  const canPrev =
    Boolean(onPrev) && (typeof currentIndex === "number" ? currentIndex > 0 : true);
  const canNext =
    Boolean(onNext) &&
    (typeof currentIndex === "number" && typeof totalCount === "number"
      ? currentIndex < totalCount - 1
      : true);

  useEffect(() => {
    if (!active) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && canPrev) onPrev?.();
      if (e.key === "ArrowRight" && canNext) onNext?.();
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, canNext, canPrev, onClose, onNext, onPrev]);

  if (!active || typeof document === "undefined") return null;

  return createPortal(
    <div
      id={dialogId}
      role="dialog"
      aria-modal="true"
      aria-label={title || "Gallery photo"}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartXRef.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
        const diff = touchStartXRef.current - endX;
        touchStartXRef.current = null;
        if (diff > 50 && canNext) onNext?.();
        else if (diff < -50 && canPrev) onPrev?.();
      }}
    >
      {/* Top-right counter & close control */}
      <div
        className="absolute top-3 right-3 sm:top-4 sm:right-4 z-[10002] flex items-center gap-2.5 sm:gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {typeof currentIndex === "number" && typeof totalCount === "number" && totalCount > 0 ? (
          <span className="rounded-full bg-black/50 px-2.5 py-1 text-xs sm:text-sm font-medium text-white/80">
            {currentIndex + 1} / {totalCount}
          </span>
        ) : null}
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="rounded-full border border-white/30 bg-black/55 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-white hover:text-black cursor-pointer"
        >
          {closeLabel} ✕
        </button>
      </div>

      {/* Previous / Next navigation arrows */}
      {hasNavigation ? (
        <>
          <button
            type="button"
            aria-label={prevLabel}
            disabled={!canPrev}
            onClick={(e) => {
              e.stopPropagation();
              if (canPrev) onPrev?.();
            }}
            className="absolute left-2 top-1/2 z-[10002] -translate-y-1/2 rounded-full border border-white/15 bg-black/55 p-2.5 sm:p-3 text-white transition hover:bg-white/90 hover:text-black disabled:opacity-20 disabled:pointer-events-none sm:left-6 cursor-pointer"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={nextLabel}
            disabled={!canNext}
            onClick={(e) => {
              e.stopPropagation();
              if (canNext) onNext?.();
            }}
            className="absolute right-2 top-1/2 z-[10002] -translate-y-1/2 rounded-full border border-white/15 bg-black/55 p-2.5 sm:p-3 text-white transition hover:bg-white/90 hover:text-black disabled:opacity-20 disabled:pointer-events-none sm:right-6 cursor-pointer"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      ) : null}

      {/* Centered responsive image & caption */}
      <figure
        className="relative z-[10001] mx-auto flex max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] max-w-[96vw] flex-col items-center justify-center px-2 pt-11 pb-2 sm:p-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={title || "Gallery photo"}
          className="max-h-[calc(100dvh-9.5rem)] sm:max-h-[82dvh] max-w-[92vw] w-auto h-auto rounded-lg object-contain shadow-2xl"
        />
        {(title || category) && (
          <figcaption className="mt-3 max-w-2xl px-2 text-center">
            {category ? (
              <span className="mb-1 inline-block rounded-full border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                {category}
              </span>
            ) : null}
            {title ? (
              <p className="text-xs font-medium text-white/90 sm:text-sm line-clamp-2">{title}</p>
            ) : null}
          </figcaption>
        )}
      </figure>
    </div>,
    document.body
  );
}
