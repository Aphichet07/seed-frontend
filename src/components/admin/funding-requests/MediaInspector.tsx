"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { AdminFundingRequestsTranslations } from "@/i18n/admin/admin-funding-requests.translations";
import type { AdminFundingRequestDto, AdminProjectMediaDto } from "@/types/admin/funding-requests";
import { AdminImageLightbox } from "../AdminImageLightbox";
import { AdminIcon } from "../shell/AdminIcons";
import { useEnterAnimation } from "../use-enter-animation";
import { fillTemplate } from "../dashboard/dashboard-format";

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

/**
 * Banner / Video / Gallery switcher for the uploaded evidence.
 *
 * Animation: the active-tab pill slides between three equal segments, and the
 * stage content fades in while scaling 97% → 100% and sharpening from a light
 * blur — a "focus pull", fitting for an evidence inspector. Only the media
 * stage changes; the rest of the pane stays put.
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
  const stageRef = useRef<HTMLDivElement>(null);
  useEnterAnimation(stageRef, tab, [
    { opacity: 0, transform: "scale(0.97)", filter: "blur(6px)" },
    { opacity: 1, transform: "scale(1)", filter: "blur(0)" },
  ]);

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

      <div
        role="tabpanel"
        className="relative mt-3 aspect-video w-full overflow-hidden rounded-[14px] bg-[var(--color-secondary)]"
      >
        <div ref={stageRef} className="absolute inset-0">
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

          {tab === "gallery" &&
            (media.gallery.length > 0 ? (
              <div className="grid h-full grid-cols-2 grid-rows-2 gap-1 bg-[var(--color-primary)]">
                {media.gallery.slice(0, 4).map((item) => (
                  <div key={item.id} className="relative overflow-hidden">
                    <InspectableImage
                      media={item}
                      sizes="(min-width: 1024px) 350px, 50vw"
                      t={t}
                      onExpand={openViewer}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyStage text={t.noMedia} />
            ))}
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
