/**
 * Client-side Image Validation & Automatic Resizing Utility (Jira PS-13).
 *
 * Acceptance Criteria (PS-13):
 * - Allowed formats: JPG / PNG only (`image/jpeg`, `image/png`)
 * - Max file size: 5MB per image
 * - Automatic image resizing (downscales oversized images & compresses via Canvas)
 */

export const PROJECT_IMAGE_MAX_BYTES = 5 * 1024 * 1024; // 5MB
export const PROJECT_IMAGE_MAX_COUNT = 10;
export const PROJECT_IMAGE_ALLOWED_TYPES = ["image/jpeg", "image/png"] as const;

export const AUTO_RESIZE_MAX_WIDTH = 1600;
export const AUTO_RESIZE_MAX_HEIGHT = 1200;
export const AUTO_RESIZE_QUALITY = 0.84;

export interface ResizedProjectImage {
  id: string;
  fileName: string;
  mimeType: "image/jpeg" | "image/png";
  dataUrl: string;
  originalSizeBytes: number;
  resizedSizeBytes: number;
  width: number;
  height: number;
  wasResized: boolean;
}

export type ImageValidationErrorCode =
  | "INVALID_TYPE"
  | "FILE_TOO_LARGE"
  | "LOAD_FAILED";

export class ProjectImageError extends Error {
  constructor(
    public readonly code: ImageValidationErrorCode,
    public readonly fileName: string,
    public readonly sizeMb?: string
  ) {
    super(code);
    this.name = "ProjectImageError";
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function estimateDataUrlBytes(dataUrl: string): number {
  const base64 = dataUrl.split(",")[1] ?? "";
  return Math.floor((base64.length * 3) / 4);
}

/**
 * Validates (JPG/PNG <= 5MB) and automatically resizes/compresses an image
 * using an offscreen HTML5 Canvas.
 */
export async function validateAndAutoResizeImage(
  file: File
): Promise<ResizedProjectImage> {
  if (
    !PROJECT_IMAGE_ALLOWED_TYPES.includes(
      file.type as (typeof PROJECT_IMAGE_ALLOWED_TYPES)[number]
    )
  ) {
    throw new ProjectImageError("INVALID_TYPE", file.name);
  }

  if (file.size > PROJECT_IMAGE_MAX_BYTES) {
    throw new ProjectImageError(
      "FILE_TOO_LARGE",
      file.name,
      (file.size / (1024 * 1024)).toFixed(2)
    );
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Image decode failed"));
      el.src = objectUrl;
    });

    const naturalW = img.naturalWidth || img.width;
    const naturalH = img.naturalHeight || img.height;

    const scale = Math.min(
      1,
      AUTO_RESIZE_MAX_WIDTH / naturalW,
      AUTO_RESIZE_MAX_HEIGHT / naturalH
    );

    const targetW = Math.max(1, Math.round(naturalW * scale));
    const targetH = Math.max(1, Math.round(naturalH * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new ProjectImageError("LOAD_FAILED", file.name);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, targetW, targetH);

    // Output as JPEG when compressing large photos, preserve PNG if small or transparent
    const outputMime: "image/jpeg" | "image/png" =
      file.type === "image/png" && file.size < 600 * 1024
        ? "image/png"
        : "image/jpeg";

    const dataUrl =
      outputMime === "image/jpeg"
        ? canvas.toDataURL("image/jpeg", AUTO_RESIZE_QUALITY)
        : canvas.toDataURL("image/png");

    const resizedBytes = estimateDataUrlBytes(dataUrl);

    return {
      id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      fileName: file.name,
      mimeType: outputMime,
      dataUrl,
      originalSizeBytes: file.size,
      resizedSizeBytes: Math.min(file.size, resizedBytes),
      width: targetW,
      height: targetH,
      wasResized: scale < 1 || resizedBytes < file.size,
    };
  } catch (err) {
    if (err instanceof ProjectImageError) throw err;
    throw new ProjectImageError("LOAD_FAILED", file.name);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
