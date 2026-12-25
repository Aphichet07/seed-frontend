"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { AdminFundingRequestsTranslations } from "@/i18n/admin/admin-funding-requests.translations";
import type { AdminFundingRequestDto, AdminProjectMediaDto } from "@/types/admin/funding-requests";
import { AdminImageLightbox } from "../ui/AdminImageLightbox";
import { AdminIcon } from "../../shell/AdminIcons";
import { fillTemplate } from "../utils/admin-format";

type MediaTab = "banner" | "video" | "gallery";
const TABS: MediaTab[] = ["banner", "video", "gallery"];

/** 134 → "2:14" */
function formatDuration(totalSec: number) {
  const minutes = Math.floor(totalSec / 60);
  const seconds = Math.round(totalSec % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * Shows the whole image, never cropped: `object-contain` on top of a blurred,
 * scaled-up copy of the same image that fills the frame. Any aspect ratio a
 * creator uploads (portrait, square, panorama) stays fully visible with no
 * black bars — which matters here, because admins judge the evidence itself.
 */
function MediaImage({ media, sizes }: { media: AdminProjectMediaDto; sizes: string }) {
  const src = media.mediaType === "video" ? media.thumbnailUrl ?? media.url : media.url;
  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        sizes={sizes}
        className="scale-110 object-cover opacity-80 blur-2xl"
      />
      <Image src={src} alt={media.alt} fill sizes={sizes} className="object-contain" />
    </>
  );
}

type MediaCopy = AdminFundingRequestsTranslations["media"];

/**
 * An image the admin can inspect: hovering reveals its pixel size top-left
 * (`project_media.width/height`) and an expand button bottom-right that opens
 * the full picture in the lightbox. Both show on mouse hover only — not on
 * focus, so they disappear again once the lightbox closes and the pointer is
 * elsewhere. Keyboard users still see the expand button while it has
 * keyboard focus (focus-visible), and on touch screens, which have no hover,
 * the button stays visible.
 */
function InspectableImage({
  media,
  sizes,
  t,
  onExpand,
}: {
  media: AdminProjectMediaDto;
  sizes: string;
  t: MediaCopy;
  /** `viaKeyboard`: opened with Enter/Space, so focus should come back afterwards. */
  onExpand: (media: AdminProjectMediaDto, viaKeyboard: boolean) => void;
}) {
  const reveal =
    "opacity-0 transition-opacity duration-200 group-hover/img:opacity-100 motion-reduce:transition-none";
  return (
    <div className="group/img absolute inset-0">
      <MediaImage media={media} sizes={sizes} />
      {media.width !== null && media.height !== null && (
        <span
          className={`pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[var(--color-secondary)]/70 px-2 py-0.5 text-[11px] tabular-nums text-[var(--color-primary)] backdrop-blur-sm ${reveal}`}
        >
          {fillTemplate(t.size, { width: media.width, height: media.height })}
        </span>
      )}
      <button
        type="button"
        // `detail` is 0 for keyboard activation, ≥ 1 for a real click.
        onClick={(event) => onExpand(media, event.detail === 0)}
        aria-label={fillTemplate(t.expand, { name: media.alt })}
        title={fillTemplate(t.expand, { name: media.alt })}
        className={`absolute bottom-2.5 right-2.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-[8px] bg-[var(--color-secondary)]/70 text-[var(--color-primary)] backdrop-blur-sm hover:bg-[var(--color-secondary)]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:opacity-100 focus-visible:ring-[var(--color-primary)]/70 [@media(hover:none)]:opacity-100 ${reveal}`}
      >
        <AdminIcon name="expand" className="h-4 w-4" />
      </button>
    </div>
  );
}

/** Dark 16:9 frame the banner, video and large gallery image sit in. */
function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-[14px] bg-[var(--color-secondary)] ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Previous / next button on the large gallery image (shown on hover). Same
 * dark see-through square as the expand button and the full-image viewer's ×:
 * black at 70% with a light blur, white chevron, a little darker on hover.
 */
function GalleryArrow({
  side,
  label,
  onClick,
}: {
  side: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-primary)]/25 bg-[var(--color-secondary)]/70 text-[var(--color-primary)] backdrop-blur-sm transition-[opacity,background-color] duration-200 hover:bg-[var(--color-secondary)]/85 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/80 opacity-0 group-hover/gallery:opacity-100 [@media(hover:none)]:opacity-100 motion-reduce:transition-none ${
        side === "left" ? "left-2.5" : "right-2.5"
      }`}
    >
      <AdminIcon name={side === "left" ? "chevronLeft" : "chevronRight"} className="h-5 w-5" />
    </button>
  );
}

/**
 * Gallery as a carousel, in the order the creator uploaded the images:
 * - one large image at a time (same inspect tools: pixel size + expand),
 * - previous / next arrows appear on hover and wrap around (first ← → last);
 *   ← / → keys work while focus is inside,
 * - images slide the way the admin moved: "next" pushes the current image out
 *   to the left while the next one comes in from the right, "previous" the
 *   other way round (a thumbnail further along counts as "next"),
 * - "2 / 6" badge top right, and a strip of small previews below with the
 *   current one outlined in action blue; click a preview to jump to it.
 */
function GalleryCarousel({
  items,
  index,
  onIndexChange,
  t,
  onExpand,
}: {
  items: AdminProjectMediaDto[];
  index: number;
  onIndexChange: (index: number) => void;
  t: MediaCopy;
  onExpand: (media: AdminProjectMediaDto, viaKeyboard: boolean) => void;
}) {
  const count = items.length;
  const current = items[index] ?? items[0];

  /**
   * The image sliding out while the new one slides in, and which way they move
   * (1 = to the next image, everything moves left; -1 = back, moves right).
   */
  const [leaving, setLeaving] = useState<{ media: AdminProjectMediaDto; direction: 1 | -1 } | null>(
    null,
  );
  const show = (next: number, direction: 1 | -1) => {
    if (next === index) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLeaving({ media: current, direction });
    }
    onIndexChange(next);
  };
  const go = (delta: 1 | -1) => show((index + delta + count) % count, delta);

  const incomingRef = useRef<HTMLDivElement>(null);
  const outgoingRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!leaving) return;
    const options = { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
    const shift = leaving.direction * 100;
    const incoming = incomingRef.current?.animate(
      [{ transform: `translateX(${shift}%)` }, { transform: "translateX(0)" }],
      options,
    );
    const outgoing = outgoingRef.current?.animate(
      [{ transform: "translateX(0)" }, { transform: `translateX(${-shift}%)` }],
      { ...options, fill: "forwards" },
    );
    // Drop the old image once it is out of view. A quicker click cancels
    // these animations (and this promise) and starts a new slide instead.
    outgoing?.finished.then(() => setLeaving(null)).catch(() => {});
    return () => {
      incoming?.cancel();
      outgoing?.cancel();
    };
  }, [leaving]);

  // Keep the current preview visible in the strip (scrolls the strip only, never the page).
  const stripRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft;
    const right = left + thumb.offsetWidth;
    if (left < strip.scrollLeft) strip.scrollTo({ left: left - 4, behavior: "smooth" });
    else if (right > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: right - strip.clientWidth + 4, behavior: "smooth" });
    }
  }, [index]);

  const position = { index: index + 1, count };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={t.thumbnailsLabel}
      onKeyDown={(event) => {
        if (count < 2) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
      }}
    >
      <Frame className="group/gallery">
        {leaving && (
          <div ref={outgoingRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
            <MediaImage media={leaving.media} sizes="(min-width: 1024px) 700px, 100vw" />
          </div>
        )}
        <div ref={incomingRef} className="absolute inset-0">
          <InspectableImage
            key={current.id}
            media={current}
            sizes="(min-width: 1024px) 700px, 100vw"
            t={t}
            onExpand={onExpand}
          />
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-[var(--color-secondary)]/70 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[var(--color-primary)] backdrop-blur-sm"
        >
          {fillTemplate(t.position, position)}
        </span>
        <span className="sr-only" aria-live="polite">
          {fillTemplate(t.positionLabel, position)}
        </span>
        {count > 1 && (
          <>
            <GalleryArrow side="left" label={t.previous} onClick={() => go(-1)} />
            <GalleryArrow side="right" label={t.next} onClick={() => go(1)} />
          </>
        )}
      </Frame>

      <ul
        ref={stripRef}
        aria-label={t.thumbnailsLabel}
        className="relative mt-2 flex gap-2 overflow-x-auto p-1 [scrollbar-width:thin]"
      >
        {items.map((item, i) => {
          const active = i === index;
          return (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => show(i, i > index ? 1 : -1)}
                aria-label={fillTemplate(t.showImage, { index: i + 1, name: item.alt })}
                aria-current={active ? "true" : undefined}
                className={`relative block h-[52px] w-[84px] cursor-pointer overflow-hidden rounded-[8px] bg-[var(--color-secondary)] ring-2 ring-offset-2 ring-offset-[var(--color-primary)] transition-[opacity,box-shadow] duration-200 focus-visible:outline-none motion-reduce:transition-none ${
                  active
                    ? "opacity-100 ring-[var(--color-action)]"
                    : "opacity-55 ring-transparent hover:opacity-100 focus-visible:ring-[var(--color-action)]/50"
                }`}
              >
                <Image src={item.url} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Banner / Video / Gallery switcher for the uploaded evidence.
 *
 * Animation: the active-tab pill slides between three equal segments, and the
 * stage slides in from the side of the tab clicked (Banner → Video → Gallery
 * moves left-to-right, going back slides the other way). Only the media
 * stage moves; the rest of the pane stays put.
 */
export function MediaInspector({
  media,
  t,
}: {
  media: AdminFundingRequestDto["media"];
  t: AdminFundingRequestsTranslations["media"];
}) {
  const [tab, setTab] = useState<MediaTab>("banner");
  const [expanded, setExpanded] = useState<{ media: AdminProjectMediaDto; viaKeyboard: boolean } | null>(null);
  const openViewer = useCallback(
    (media: AdminProjectMediaDto, viaKeyboard: boolean) => setExpanded({ media, viaKeyboard }),
    []
  );
  const closeViewer = useCallback(() => setExpanded(null), []);
  /** Large gallery image; kept while switching tabs. */
  const [galleryIndex, setGalleryIndex] = useState(0);
  // Switching tabs slides the stage in from the side of the tab clicked:
  // a tab to the right comes in from the right, one to the left from the left.
  const stageRef = useRef<HTMLDivElement>(null);
  const tabIndex = TABS.indexOf(tab);
  const previousTabIndex = useRef(tabIndex);
  useLayoutEffect(() => {
    const from = previousTabIndex.current;
    previousTabIndex.current = tabIndex;
    const stage = stageRef.current;
    if (from === tabIndex || !stage || typeof stage.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = stage.animate(
      [
        { transform: `translateX(${tabIndex > from ? 100 : -100}%)` },
        { transform: "translateX(0)" },
      ],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    return () => animation.cancel();
  }, [tabIndex]);

  const labels: Record<MediaTab, string> = {
    banner: t.banner,
    video: fillTemplate(t.video, { count: media.videos.length }),
    gallery: fillTemplate(t.gallery, { count: media.gallery.length, limit: media.galleryLimit }),
  };
  const activeIndex = TABS.indexOf(tab);
  const video = media.videos[0];

  return (
    <section>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-[13px] font-medium">{t.heading}</h3>

        {/* Segmented control with a sliding pill */}
        <div
          role="tablist"
          aria-label={t.tabsLabel}
          className="relative grid w-full grid-cols-3 rounded-[10px] border border-[var(--color-border-subtle)] p-0.5 sm:w-[330px]"
        >
          <span
            aria-hidden="true"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
            className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-[8px] bg-[var(--color-action)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          />
          {TABS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`relative z-10 h-8 cursor-pointer truncate px-2 text-[11px] font-medium transition-colors duration-200 ${
                tab === key ? "text-[var(--color-primary)]" : "text-[var(--color-secondary)]"
              }`}
            >
              {labels[key]}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" className="mt-3 overflow-hidden">
        <div ref={stageRef}>
          {tab === "gallery" && media.gallery.length > 0 ? (
            <GalleryCarousel
              items={media.gallery}
              index={Math.min(galleryIndex, media.gallery.length - 1)}
              onIndexChange={setGalleryIndex}
              t={t}
              onExpand={openViewer}
            />
          ) : (
            <Frame>
              {tab === "banner" &&
                (media.banner ? (
                  <InspectableImage
                    media={media.banner}
                    sizes="(min-width: 1024px) 700px, 100vw"
                    t={t}
                    onExpand={openViewer}
                  />
                ) : (
                  <EmptyStage text={t.noMedia} />
                ))}
              {tab === "video" &&
                (video ? <VideoStage video={video} t={t} /> : <EmptyStage text={t.noMedia} />)}
              {tab === "gallery" && <EmptyStage text={t.noMedia} />}
            </Frame>
          )}
        </div>
      </div>

      {expanded && (
        <AdminImageLightbox
          src={expanded.media.url}
          alt={expanded.media.alt}
          restoreFocus={expanded.viaKeyboard}
          closeLabel={t.closeViewer}
          onClose={closeViewer}
        />
      )}
    </section>
  );
}

/**
 * Plays the upload in a native <video> (controls, poster from `thumbnail_key`,
 * only metadata preloaded) whenever there is a real file URL. Mock records
 * have no file (`url` is empty), so they keep the poster + play badge preview.
 */
function VideoStage({
  video,
  t,
}: {
  video: AdminProjectMediaDto;
  t: MediaCopy;
}) {
  if (video.url) {
    return (
      <video
        key={video.id}
        src={video.url}
        poster={video.thumbnailUrl ?? undefined}
        controls
        playsInline
        preload="metadata"
        aria-label={video.alt}
        className="h-full w-full bg-[var(--color-secondary)] object-contain"
      />
    );
  }

  return (
    <>
      <MediaImage media={video} sizes="(min-width: 1024px) 700px, 100vw" />
      <div className="absolute inset-0 bg-[var(--color-secondary)]/45" />
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-secondary)]">
        <AdminIcon name="play" className="ml-0.5 h-6 w-6" />
      </span>
      {video.durationSec !== null && (
        <span className="absolute bottom-3 right-3 rounded-full bg-[var(--color-secondary)]/70 px-2 py-0.5 text-[11px] tabular-nums text-[var(--color-primary)]">
          {formatDuration(video.durationSec)}
        </span>
      )}
      <span className="absolute bottom-3 left-3 text-[11px] text-[var(--color-primary)]/85">
        {t.videoNote}
      </span>
    </>
  );
}

function EmptyStage({ text }: { text: string }) {
  return (
    <div className="flex h-full items-center justify-center text-[13px] text-[var(--color-primary)]/70">
      {text}
    </div>
  );
}
