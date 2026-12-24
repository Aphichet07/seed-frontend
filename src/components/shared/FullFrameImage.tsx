"use client";

interface FullFrameImageProps {
  src: string;
  alt: string;
  imgClassName?: string;
}

/**
 * Renders an image completely uncropped (`object-contain`) while filling any
 * remaining aspect-ratio space with a soft, color-matched blurred backdrop
 * of the same image — eliminating empty gray sidebars without cutting edges.
 */
export function FullFrameImage({
  src,
  alt,
  imgClassName = "",
}: FullFrameImageProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-black/5">
      {/* Ambient blurred fill matching the image's own palette */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-115 object-cover blur-2xl opacity-60 saturate-125"
      />
      {/* Crisp, completely uncropped foreground image */}
      <img
        src={src}
        alt={alt}
        className={`relative z-10 h-full w-full object-contain ${imgClassName}`}
      />
    </div>
  );
}
