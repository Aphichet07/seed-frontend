/**
 * Converts YouTube or Vimeo share URLs into safe embeddable iframe URLs
 * for PS-11 Project Detail presentation video playback.
 */
export interface ParsedVideoEmbed {
  provider: "youtube" | "vimeo";
  videoId: string;
  embedUrl: string;
  autoplayEmbedUrl: string;
  thumbnailUrl: string | null;
}

export function parseVideoEmbedUrl(rawUrl?: string | null): ParsedVideoEmbed | null {
  const trimmed = (rawUrl ?? "").trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();

    // YouTube: youtube.com/watch?v=ID, youtu.be/ID, youtube.com/shorts/ID, youtube.com/embed/ID
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return {
          provider: "youtube",
          videoId: id,
          embedUrl: `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`,
          autoplayEmbedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
          thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        };
      }
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      let id = url.searchParams.get("v");
      if (!id) {
        const parts = url.pathname.split("/").filter(Boolean);
        if (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") {
          id = parts[1] ?? null;
        }
      }
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return {
          provider: "youtube",
          videoId: id,
          embedUrl: `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`,
          autoplayEmbedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
          thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        };
      }
    }

    // Vimeo: vimeo.com/123456789 or player.vimeo.com/video/123456789
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const parts = url.pathname.split("/").filter(Boolean);
      const id = parts[parts.length - 1];
      if (id && /^\d{6,15}$/.test(id)) {
        return {
          provider: "vimeo",
          videoId: id,
          embedUrl: `https://player.vimeo.com/video/${id}`,
          autoplayEmbedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`,
          thumbnailUrl: null,
        };
      }
    }
  } catch {
    return null;
  }

  return null;
}
