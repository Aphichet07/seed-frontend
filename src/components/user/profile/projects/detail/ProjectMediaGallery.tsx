"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FullFrameImage } from "@/components/shared/FullFrameImage";
import { parseVideoEmbedUrl } from "@/lib/video-embed";
import type { SupportedLocale } from "@/types/shared";
import type { ProjectMediaItemDto } from "@/types/user/project-create";

interface ProjectMediaGalleryProps {
  title: string;
  media: ProjectMediaItemDto[];
  videoUrl?: string;
  locale: SupportedLocale;
}

/**
 * Hero Media Gallery + Embedded Presentation Video Player (PS-11).
 * Includes uncropped `FullFrameImage` display, YouTube/Vimeo Facade preview
 * with autoplay iframe, thumbnail switcher, and full-screen image lightbox.
 */
export function ProjectMediaGallery({
  title,
  media,
  videoUrl,
  locale,
}: ProjectMediaGalleryProps) {
  const cover = media.find((m) => m.isCover) ?? media[0] ?? null;
  const videoEmbed = parseVideoEmbedUrl(videoUrl);
  const [activeImageId, setActiveImageId] = useState<string | null>(
    cover?.id ?? null
  );
  // Fixed video-first: when a presentation video is attached, display it first
  const [activeMediaMode, setActiveMediaMode] = useState<"image" | "video">(
    videoEmbed ? "video" : "image"
  );
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [lightboxImage, setLightboxImage] =
    useState<ProjectMediaItemDto | null>(null);

  useEffect(() => {
    const nextCover = media.find((m) => m.isCover) ?? media[0] ?? null;
    const hasVideo = Boolean(parseVideoEmbedUrl(videoUrl));
    setActiveImageId(nextCover?.id ?? null);
    setActiveMediaMode(hasVideo ? "video" : "image");
    setIsVideoPlaying(false);
  }, [media, videoUrl]);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImage]);

  const activeImage =
    media.find((m) => m.id === activeImageId) ?? media[0] ?? null;

  // Unified ordered slide list (Video first when present, then images)
  const slides: Array<
    { type: "video" } | { type: "image"; item: ProjectMediaItemDto }
  > = [
    ...(videoEmbed ? [{ type: "video" as const }] : []),
    ...media.map((item) => ({ type: "image" as const, item })),
  ];

  const currentSlideIndex = Math.max(
    0,
    slides.findIndex((slide) =>
      activeMediaMode === "video" && videoEmbed
        ? slide.type === "video"
        : slide.type === "image" && slide.item.id === activeImage?.id
    )
  );

  const goToSlide = (nextIndex: number) => {
    if (slides.length <= 1) return;
    const wrapped = (nextIndex + slides.length) % slides.length;
    const target = slides[wrapped];
    if (!target) return;
    setIsVideoPlaying(false);
    if (target.type === "video") {
      setActiveMediaMode("video");
    } else {
      setActiveMediaMode("image");
      setActiveImageId(target.item.id);
    }
  };

  const stepLightbox = (delta: number) => {
    if (!lightboxImage || media.length <= 1) return;
    const idx = media.findIndex((m) => m.id === lightboxImage.id);
    const nextIdx = (Math.max(0, idx) + delta + media.length) % media.length;
    const nextImg = media[nextIdx];
    if (nextImg) {
      setLightboxImage(nextImg);
      setActiveMediaMode("image");
      setActiveImageId(nextImg.id);
    }
  };

  useEffect(() => {
    if (!lightboxImage) return;
    const onArrowKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      }
    };
    window.addEventListener("keydown", onArrowKey);
    return () => window.removeEventListener("keydown", onArrowKey);
  }, [lightboxImage, media]);

  return (
    <>
      <div className="rounded-[24px] border border-[var(--color-border-subtle)] overflow-hidden bg-white shadow-xs">
        <div className="relative group/stage">
          {activeMediaMode === "video" && videoEmbed ? (
            <div
              data-dark-surface="true"
              className="relative w-full h-[260px] sm:h-[420px] lg:h-[clamp(440px,62svh,580px)] bg-black overflow-hidden"
            >
              {isVideoPlaying || !videoEmbed.thumbnailUrl ? (
                <iframe
                  key={videoEmbed.autoplayEmbedUrl}
                  src={
                    isVideoPlaying
                      ? videoEmbed.autoplayEmbedUrl
                      : videoEmbed.embedUrl
                  }
                  title={`${title} presentation video`}
                  width="100%"
                  height="100%"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                  }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsVideoPlaying(true)}
                  aria-label={
                    locale === "TH"
                      ? "เล่นวิดีโอนำเสนอ"
                      : "Play presentation video"
                  }
                  className="group absolute inset-0 h-full w-full cursor-pointer overflow-hidden bg-black"
                >
                  <img
                    src={videoEmbed.thumbnailUrl}
                    alt={`${title} video thumbnail`}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
                    <span className="flex h-[60px] w-[60px] sm:h-[68px] sm:w-[68px] items-center justify-center rounded-full bg-white/95 text-[var(--color-secondary)] shadow-md transition-transform duration-200 group-hover:scale-105">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="ml-1"
                        aria-hidden="true"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </span>
                  </span>
                </button>
              )}
            </div>
          ) : (
            activeImage && (
              <button
                type="button"
                onClick={() => setLightboxImage(activeImage)}
                aria-label={
                  locale === "TH" ? "ขยายรูปภาพเต็มจอ" : "Expand image"
                }
                className="group relative block w-full h-[260px] sm:h-[420px] lg:h-[clamp(440px,62svh,580px)] overflow-hidden cursor-zoom-in"
              >
                <FullFrameImage src={activeImage.dataUrl} alt={title} />
                <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-[8px] bg-black/65 px-2.5 py-1 text-[11.5px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  {locale === "TH" ? "คลิกเพื่อขยาย" : "Click to expand"}
                </span>
              </button>
            )
          )}

          {/* Left / Right Slide Arrows */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goToSlide(currentSlideIndex - 1);
                }}
                aria-label={locale === "TH" ? "สไลด์ก่อนหน้า" : "Previous media"}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-[38px] w-[38px] sm:h-[42px] sm:w-[42px] items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md shadow-sm hover:bg-black/70 active:scale-95 transition-all cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goToSlide(currentSlideIndex + 1);
                }}
                aria-label={locale === "TH" ? "สไลด์ถัดไป" : "Next media"}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-[38px] w-[38px] sm:h-[42px] sm:w-[42px] items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md shadow-sm hover:bg-black/70 active:scale-95 transition-all cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>

              <span className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-[8px] bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white tabular-nums backdrop-blur-sm">
                {currentSlideIndex + 1} / {slides.length}
              </span>
            </>
          )}
        </div>

        {(media.length > 1 || videoEmbed) && (
          <div className="p-3 sm:p-4 border-t border-[var(--color-border-subtle)]/70 flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar">
            {/* Demo Video tile fixed FIRST when present */}
            {videoEmbed && (
              <button
                type="button"
                onClick={() => {
                  setActiveMediaMode("video");
                  setIsVideoPlaying(false);
                }}
                className={`relative h-[54px] sm:h-[64px] min-w-[94px] sm:min-w-[114px] px-3 shrink-0 overflow-hidden rounded-[10px] border-2 bg-[#111827] text-white flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                  activeMediaMode === "video"
                    ? "border-[var(--color-action)]"
                    : "border-transparent opacity-85 hover:opacity-100"
                }`}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span className="text-[11px] font-medium leading-none whitespace-nowrap">
                  {locale === "TH" ? "วิดีโอนำเสนอ" : "Demo Video"}
                </span>
              </button>
            )}

            {media.map((img) => {
              const isSelected =
                activeMediaMode === "image" && activeImage?.id === img.id;
              return (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => {
                    setActiveMediaMode("image");
                    setIsVideoPlaying(false);
                    setActiveImageId(img.id);
                  }}
                  className={`relative h-[54px] sm:h-[64px] w-[78px] sm:w-[92px] shrink-0 overflow-hidden rounded-[10px] border-2 bg-[#f4f5f7] transition-all cursor-pointer ${
                    isSelected
                      ? "border-[var(--color-action)]"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <FullFrameImage src={img.dataUrl} alt={img.fileName} />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Screen Gallery Image Lightbox */}
      {lightboxImage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label={locale === "TH" ? "ปิดรูปภาพ" : "Close image preview"}
              className="absolute top-4 right-4 inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
            >
              ✕
            </button>

            {media.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(-1);
                  }}
                  aria-label={locale === "TH" ? "รูปก่อนหน้า" : "Previous image"}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(1);
                  }}
                  aria-label={locale === "TH" ? "รูปถัดไป" : "Next image"}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 active:scale-95 transition-all cursor-pointer"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </>
            )}

            <img
              src={lightboxImage.dataUrl}
              alt={lightboxImage.fileName}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88dvh] max-w-[92vw] rounded-[14px] object-contain animate-fade-in-slide"
            />
          </div>,
          document.body
        )}
    </>
  );
}
