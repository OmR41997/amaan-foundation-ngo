"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { LightboxModal } from "@/components/ui/lightbox-modal";

type ImageGridLightboxProps = {
  images: readonly string[];
  alts: readonly string[];
  /** Thumbnail preset: taller cells for portraits (default `"tall"`), or `"aspect"` for aspect-ratio based */
  thumbnailHeight?: "tall" | "medium" | "aspect";
  /** Optional custom aspect ratio for thumbnails, e.g. "aspect-[3/4]" */
  aspectRatio?: string;
  /** Image object-fit mode on thumbnails: default "cover" */
  fitMode?: "cover" | "contain";
  /** Custom grid CSS classes */
  gridClassName?: string;
  /** Initial count of thumbnails to display before expanding (default undefined = show all) */
  initialLimit?: number;
  /** Number of initial thumbnails to load eagerly with high priority for LCP optimization (default 4) */
  priorityCount?: number;
  showMoreLabel?: string;
  showLessLabel?: string;
  closeLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
};

export function ImageGridLightbox({
  images,
  alts,
  thumbnailHeight = "aspect",
  aspectRatio = "aspect-[3/4]",
  fitMode = "cover",
  gridClassName = "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4 lg:gap-5",
  initialLimit,
  priorityCount = 4,
  showMoreLabel = "View all photos",
  showLessLabel = "Show fewer",
  closeLabel = "Close",
  prevLabel = "Previous image",
  nextLabel = "Next image",
}: ImageGridLightboxProps) {
  const uid = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(!initialLimit);

  const displayImages = expanded || !initialLimit ? images : images.slice(0, initialLimit);

  const heightClass =
    thumbnailHeight === "aspect"
      ? `${aspectRatio} w-full`
      : thumbnailHeight === "tall"
      ? "min-h-[260px] h-[clamp(260px,48vw,380px)] sm:min-h-[280px] sm:h-[clamp(280px,36vw,400px)] w-full"
      : "min-h-[180px] h-[clamp(180px,32vw,260px)] w-full";

  const fitClass =
    fitMode === "contain"
      ? "object-contain p-2"
      : "object-cover object-top sm:object-center";

  return (
    <>
      <div className={gridClassName}>
        {displayImages.map((src, index) => {
          const alt = alts[index] ?? `Image ${index + 1}`;
          return (
            <button
              key={src}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-haspopup="dialog"
              aria-expanded={openIndex === index}
              aria-controls={`${uid}-dialog`}
              aria-label={`View full image: ${alt}`}
              className={`group relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-left shadow-sm transition-all duration-300 hover:border-[var(--primary)]/50 hover:shadow-md hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] ${heightClass}`}
            >
              <Image
                src={src}
                alt={alt}
                fill
                priority={index < priorityCount}
                loading={index < priorityCount ? "eager" : "lazy"}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={`${fitClass} transition duration-300 group-hover:scale-[1.03]`}
              />
              <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10 pointer-events-none" />
            </button>
          );
        })}
      </div>

      {initialLimit && images.length > initialLimit && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)] bg-transparent px-6 py-2.5 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--primary)] hover:text-white"
          >
            {expanded ? showLessLabel : `${showMoreLabel} (${images.length})`}
          </button>
        </div>
      )}

      <LightboxModal
        isOpen={openIndex !== null && Boolean(images[openIndex])}
        onClose={() => setOpenIndex(null)}
        imageSrc={openIndex !== null ? images[openIndex] ?? "" : ""}
        title={openIndex !== null ? (alts[openIndex] ?? `Image ${openIndex + 1}`) : undefined}
        currentIndex={openIndex ?? undefined}
        totalCount={images.length}
        onPrev={() => setOpenIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))}
        onNext={() =>
          setOpenIndex((prev) => (prev !== null && prev < images.length - 1 ? prev + 1 : prev))
        }
        closeLabel={closeLabel}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        dialogId={`${uid}-dialog`}
      />
    </>
  );
}
