"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FullFrameImage } from "@/components/shared/FullFrameImage";
import { Skeleton } from "@/components/shared/Skeleton";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import {
  ProjectImageError,
  validateAndAutoResizeImage,
} from "@/lib/image-resize";
import { parseVideoEmbedUrl } from "@/lib/video-embed";
import { STUDENT_PROFILE_MOCK } from "@/mocks/user/profile.mock";
import { profileService } from "@/services/user/profile.service";
import { projectService } from "@/services/user/project.service";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type {
  CreatedProjectDto,
  ProjectMediaItemDto,
  ProjectProgressUpdateDto,
} from "@/types/user/project-create";
import { AppNavbar } from "../../shared/AppNavbar";
import { AuthGateModal, type AuthGateReason } from "../../shared/AuthGateModal";
import { ProjectCommentsSection } from "./ProjectCommentsSection";
import {
  ConfirmDeleteModal,
  ProgressComposerModal,
  ProgressDetailModal,
} from "./ProjectProgressModals";
import { ProjectSidebarCards } from "./ProjectSidebarCards";

interface ProjectDetailClientProps {
  slug: string;
}

const LOCALE_STORAGE_KEY = "seeds_locale";
const ACCESS_TOKEN_KEY = "seeds_access_token";
const MAX_PROGRESS_PHOTOS = 6;

/**
 * Live destination page for student projects (`/projects/[slug]`).
 * Composes modular sub-components from `profile/projects/`:
 * - ProjectSidebarCards (Funding Status, Sprint Plan, Team, Links)
 * - ProjectCommentsSection (strict own-comment-only Edit & Delete)
 * - ProjectProgressModals (Progress Composer, Detail Lightbox, Confirm Delete)
 */
export function ProjectDetailClient({ slug }: ProjectDetailClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const justCreated = searchParams.get("created") === "1";
  const justUpdated = searchParams.get("updated") === "1";
  const openUpdateOnLoad = searchParams.get("update") === "1";

  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState({
    id: STUDENT_PROFILE_MOCK.publicId,
    name: STUDENT_PROFILE_MOCK.displayName,
  });
  const [project, setProject] = useState<CreatedProjectDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImageId, setActiveImageId] = useState<string | null>(null);
  const [activeMediaMode, setActiveMediaMode] = useState<"image" | "video">(
    "image"
  );
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<ProjectMediaItemDto | null>(
    null
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const [supportNotice, setSupportNotice] = useState(false);

  // Guest Auth Gate Modal
  const [authGateOpen, setAuthGateOpen] = useState(false);
  const [authGateReason, setAuthGateReason] =
    useState<AuthGateReason>("interact");

  // Progress Composer Modal State (Create & Edit)
  const [showProgressModal, setShowProgressModal] = useState(openUpdateOnLoad);
  const [editingUpdateId, setEditingUpdateId] = useState<string | null>(null);
  const [progressSprintId, setProgressSprintId] = useState<string>("");
  const [progressTitle, setProgressTitle] = useState("");
  const [progressSummary, setProgressSummary] = useState("");
  const [progressImages, setProgressImages] = useState<ProjectMediaItemDto[]>(
    []
  );
  const [isProcessingPhotos, setIsProcessingPhotos] = useState(false);
  const [progressError, setProgressError] = useState<string | null>(null);
  const [isPostingProgress, setIsPostingProgress] = useState(false);

  // Progress Detail Pop-up Lightbox State
  const [selectedUpdate, setSelectedUpdate] =
    useState<ProjectProgressUpdateDto | null>(null);
  const [selectedUpdatePhotoIdx, setSelectedUpdatePhotoIdx] = useState(0);

  // Delete Confirmation Modals
  const [confirmDeleteProject, setConfirmDeleteProject] = useState(false);
  const [deleteUpdateTarget, setDeleteUpdateTarget] =
    useState<ProjectProgressUpdateDto | null>(null);

  const progressFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let hasToken = false;
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocale(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
      hasToken = Boolean(window.localStorage.getItem(ACCESS_TOKEN_KEY));
      setIsLoggedIn(hasToken);
    } catch {
      // Ignore storage errors
    }

    let cancelled = false;

    if (hasToken) {
      profileService
        .getMyProfile()
        .then((me) => {
          if (!cancelled) {
            setCurrentUser({ id: me.publicId, name: me.displayName });
          }
        })
        .catch(() => {});
    }

    projectService
      .getProjectBySlug(slug)
      .then((found) => {
        if (!cancelled) {
          setProject(found);
          const cover = found?.media.find((m) => m.isCover) ?? found?.media[0];
          setActiveImageId(cover?.id ?? null);
          setActiveMediaMode("image");
          setIsVideoPlaying(false);
          if (found?.sprints?.[0]) {
            setProgressSprintId(found.sprints[0].id);
          }
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (openUpdateOnLoad) {
      setShowProgressModal(true);
    }
  }, [openUpdateOnLoad]);

  useEffect(() => {
    if (!selectedUpdate && !lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedUpdate(null);
        setLightboxImage(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedUpdate, lightboxImage]);

  const handleLocaleChange = (nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale.toLowerCase();
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors
    }
  };

  const handleUploadProgressPhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setProgressError(null);

    const remaining = MAX_PROGRESS_PHOTOS - progressImages.length;
    if (remaining <= 0) {
      setProgressError(
        locale === "TH"
          ? `อัปโหลดรูปความคืบหน้าได้สูงสุด ${MAX_PROGRESS_PHOTOS} รูปต่อครั้ง`
          : `You can upload up to ${MAX_PROGRESS_PHOTOS} photos per progress update.`
      );
      return;
    }

    setIsProcessingPhotos(true);
    const added: ProjectMediaItemDto[] = [];
    const selected = Array.from(files).slice(0, remaining);

    for (const file of selected) {
      try {
        const resized = await validateAndAutoResizeImage(file);
        added.push({ ...resized, isCover: false });
      } catch (err) {
        if (err instanceof ProjectImageError) {
          setProgressError(
            locale === "TH"
              ? `${err.fileName}: รองรับเฉพาะ JPG/PNG ขนาดไม่เกิน 5MB`
              : `${err.fileName}: Only JPG/PNG files up to 5MB are allowed.`
          );
        } else {
          setProgressError(
            locale === "TH"
              ? "ไม่สามารถประมวลผลรูปภาพได้ กรุณาลองใหม่"
              : "Could not process image. Please try another file."
          );
        }
      }
    }

    if (added.length > 0) {
      setProgressImages((prev) => [...prev, ...added]);
    }
    setIsProcessingPhotos(false);
  };

  const handleSubmitProgressUpdate = async () => {
    if (!project) return;
    setProgressError(null);

    if (!progressTitle.trim()) {
      setProgressError(
        locale === "TH"
          ? "กรุณาระบุหัวข้อการอัปเดตความคืบหน้า"
          : "Please enter a title for this progress update."
      );
      return;
    }
    if (!progressSummary.trim()) {
      setProgressError(
        locale === "TH"
          ? "กรุณาระบุรายละเอียดความคืบหน้าที่ทำได้"
          : "Please describe what you accomplished in this update."
      );
      return;
    }
    if (progressImages.length === 0) {
      setProgressError(
        locale === "TH"
          ? "กรุณาอัปโหลดรูปภาพความคืบหน้าอย่างน้อย 1 รูป"
          : "Please upload at least 1 progress photo."
      );
      return;
    }

    setIsPostingProgress(true);
    try {
      const matchedSprint = (project.sprints ?? []).find(
        (s) => s.id === progressSprintId
      );
      const updatePayload = {
        sprintId: matchedSprint?.id ?? null,
        sprintTitle: matchedSprint?.title ?? null,
        title: progressTitle.trim(),
        summary: progressSummary.trim(),
        images: progressImages,
        authorName: currentUser.name,
      };

      const updated = editingUpdateId
        ? await projectService.updateProjectProgressUpdate(
            project.slug,
            editingUpdateId,
            updatePayload
          )
        : await projectService.addProjectProgressUpdate(
            project.slug,
            updatePayload
          );

      if (updated) setProject(updated);
      setEditingUpdateId(null);
      setProgressTitle("");
      setProgressSummary("");
      setProgressImages([]);
      setShowProgressModal(false);
    } catch {
      setProgressError(
        locale === "TH"
          ? "ไม่สามารถบันทึกความคืบหน้าได้ กรุณาลองใหม่"
          : "Could not save progress update. Please try again."
      );
    } finally {
      setIsPostingProgress(false);
    }
  };

  const openCreateProgressModal = () => {
    setEditingUpdateId(null);
    setProgressSprintId(project?.sprints?.[0]?.id ?? "");
    setProgressTitle("");
    setProgressSummary("");
    setProgressImages([]);
    setProgressError(null);
    setShowProgressModal(true);
  };

  const openEditProgressModal = (upd: ProjectProgressUpdateDto) => {
    setEditingUpdateId(upd.id);
    setProgressSprintId(upd.sprintId ?? "");
    setProgressTitle(upd.title);
    setProgressSummary(upd.summary);
    setProgressImages(upd.images);
    setProgressError(null);
    setShowProgressModal(true);
  };

  const openAuthGate = (reason: AuthGateReason) => {
    setAuthGateReason(reason);
    setAuthGateOpen(true);
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Ignore clipboard errors in non-HTTPS contexts
    }
  };

  const handleToggleLike = async () => {
    if (!project) return;
    if (!isLoggedIn) {
      openAuthGate("interact");
      return;
    }
    const updated = await projectService.toggleProjectLike(project.slug);
    if (updated) setProject(updated);
  };

  const handleSupportClick = () => {
    if (!isLoggedIn) {
      openAuthGate("support");
      return;
    }
    setSupportNotice(true);
    window.setTimeout(() => setSupportNotice(false), 3500);
  };

  const t = CREATE_PROJECT_TRANSLATIONS[locale];
  const isOwner = Boolean(
    isLoggedIn && project && !project.publicId.startsWith("pub_proj_")
  );
  const videoEmbed = parseVideoEmbedUrl(project?.videoUrl);
  const activeImage =
    project?.media.find((m) => m.id === activeImageId) ??
    project?.media[0] ??
    null;
  const isPendingApproval = project?.status === "pending_approval";
  const progressUpdates = project?.progressUpdates ?? [];

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)] overflow-x-clip">
      <AppNavbar
        activeRoute="explore"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
        isGuest={!isLoggedIn}
        onRequireAuth={() => openAuthGate("nav")}
      />

      <main className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20">
        {/* Admin Approval Pending Banner (Owner only) */}
        {isOwner && (justCreated || isPendingApproval) && (
          <div
            role="status"
            className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--color-status-pending)]/40 bg-[var(--color-status-pending)]/10 px-4 py-3.5 text-[13.5px] animate-fade-in-slide"
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-1 h-2 w-2 rounded-full bg-[var(--color-status-pending)] shrink-0" />
              <div>
                <p className="font-medium text-[#9a5800]">
                  {locale === "TH"
                    ? "ส่งโปรเจกต์ให้แอดมินตรวจสอบแล้ว (Pending Admin Approval)"
                    : "Submitted for Admin Approval"}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#9a5800]/85">
                  {locale === "TH"
                    ? "ผลงานของคุณกำลังรอแอดมินอนุมัติก่อนเผยแพร่สู่หน้า Explore คุณยังสามารถแก้ไขหรืออัปเดตความคืบหน้าได้ตามปกติ"
                    : "Your project is currently under review by the SEEDS admin team before appearing publicly on Explore. You can still edit details or post updates."}
                </p>
              </div>
            </div>
            <Link
              href="/profile"
              className="text-[13px] font-medium text-[#9a5800] underline hover:opacity-80 shrink-0"
            >
              {locale === "TH" ? "ดูในโปรไฟล์ของฉัน" : "View in My Projects"}
            </Link>
          </div>
        )}

        {justUpdated && (
          <div
            role="status"
            className="mb-5 flex items-center justify-between gap-3 rounded-[14px] border border-[var(--color-status-success)]/35 bg-[var(--color-status-success)]/10 px-4 py-3 text-[13.5px] font-medium text-[#008a00] animate-fade-in-slide"
          >
            <span>
              ✓{" "}
              {locale === "TH"
                ? "บันทึกการแก้ไขโปรเจกต์เรียบร้อยแล้ว"
                : "Project changes saved successfully."}
            </span>
          </div>
        )}

        {supportNotice && (
          <div
            role="status"
            className="mb-5 flex items-center justify-between gap-3 rounded-[14px] border border-[var(--color-action)]/30 bg-[var(--color-action)]/8 px-4 py-3 text-[13.5px] font-medium text-[var(--color-action)] animate-fade-in-slide"
          >
            <span>
              {locale === "TH"
                ? "ระบบชำระเงิน PromptPay Micro-Funding กำลังจะเปิดให้บริการใน Sprint ถัดไป"
                : "PromptPay micro-funding checkout is coming in the next sprint."}
            </span>
          </div>
        )}

        {/* Top Action Bar: Back Link + Share / Owner Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={isOwner ? "/profile" : "/explore"}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-black/75 hover:text-[var(--color-action)] transition-colors"
          >
            <span>←</span>
            <span>
              {isOwner
                ? t.detailPage.backToProfile
                : locale === "TH"
                  ? "กลับไปหน้า Explore"
                  : "Back to Explore"}
            </span>
          </Link>

          {project && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 h-[36px] px-3.5 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors cursor-pointer"
              >
                <span>
                  {copiedLink
                    ? locale === "TH"
                      ? "✓ คัดลอกลิงก์แล้ว"
                      : "✓ Link Copied"
                    : locale === "TH"
                      ? "แชร์ลิงก์"
                      : "Share"}
                </span>
              </button>

              {isOwner && (
                <>
                  <Link
                    href={`/projects/create?edit=${project.publicId}`}
                    className="inline-flex items-center h-[36px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors"
                  >
                    {locale === "TH" ? "แก้ไขโปรเจกต์" : "Edit Project"}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteProject(true)}
                    className="inline-flex items-center h-[36px] px-4 rounded-[9px] border border-[var(--color-status-error)]/30 bg-white text-[13px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/10 transition-colors cursor-pointer"
                  >
                    {locale === "TH" ? "ลบโปรเจกต์" : "Delete Project"}
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="mt-6 space-y-5">
            <Skeleton className="h-[340px] w-full rounded-[24px]" />
            <Skeleton className="h-8 w-80" />
            <Skeleton className="h-5 w-full max-w-[540px]" />
          </div>
        ) : !project ? (
          <div className="mt-8 rounded-[24px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] p-12 text-center">
            <h1 className="text-[20px] font-medium text-[var(--color-secondary)]">
              {t.detailPage.notFoundTitle}
            </h1>
            <p className="mt-1.5 text-[14px] text-[var(--color-text-muted)]">
              {t.detailPage.notFoundSubtitle}
            </p>
            <Link
              href="/projects/create"
              className="mt-5 inline-flex items-center justify-center h-[42px] px-5 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white"
            >
              {t.detailPage.createAnother}
            </Link>
          </div>
        ) : (
          <article className="mt-5 space-y-8">
            {/* Hero Media Gallery + Embedded Presentation Video (PS-11) */}
            <div className="rounded-[24px] border border-[var(--color-border-subtle)] overflow-hidden bg-white shadow-xs">
              {activeMediaMode === "video" && videoEmbed ? (
                <div className="relative w-full h-0 pb-[56.25%] bg-black overflow-hidden">
                  {isVideoPlaying || !videoEmbed.thumbnailUrl ? (
                    <iframe
                      key={videoEmbed.autoplayEmbedUrl}
                      src={
                        isVideoPlaying
                          ? videoEmbed.autoplayEmbedUrl
                          : videoEmbed.embedUrl
                      }
                      title={`${project.title} presentation video`}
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
                        alt={`${project.title} video thumbnail`}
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
                    className="group relative block w-full aspect-[16/9] sm:aspect-[16/8.5] overflow-hidden cursor-zoom-in"
                  >
                    <FullFrameImage
                      src={activeImage.dataUrl}
                      alt={project.title}
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-[8px] bg-black/65 px-2.5 py-1 text-[11.5px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      {locale === "TH" ? "คลิกเพื่อขยาย" : "Click to expand"}
                    </span>
                  </button>
                )
              )}

              {(project.media.length > 1 || videoEmbed) && (
                <div className="p-3 sm:p-4 border-t border-[var(--color-border-subtle)]/70 flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar">
                  {project.media.map((img) => {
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
                        <FullFrameImage
                          src={img.dataUrl}
                          alt={img.fileName}
                        />
                      </button>
                    );
                  })}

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
                </div>
              )}
            </div>

            {/* Two-Column Body: Main Content (Left) + Balanced Sticky Sidebar (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-[6px] px-2.5 py-1 text-[12px] font-medium text-white"
                      style={{
                        backgroundColor: getCategoryColor(project.category),
                      }}
                    >
                      {t.categories[project.category]}
                    </span>
                    <span className="rounded-[6px] bg-[#f2f4f8] px-2.5 py-1 text-[12px] font-medium text-black/70">
                      {t.step3.stages[project.stage]}
                    </span>
                  </div>

                  <h1 className="text-[26px] sm:text-[34px] font-medium leading-tight text-[var(--color-secondary)]">
                    {project.title}
                  </h1>

                  <p className="text-[16px] text-[var(--color-text-muted)] leading-relaxed">
                    {project.tagline}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-[var(--color-text-muted)]">
                      <span className="font-medium text-[var(--color-secondary)]">
                        {project.creatorName}
                      </span>
                      {project.teamName && (
                        <>
                          <span>·</span>
                          <span>{project.teamName}</span>
                        </>
                      )}
                      <span>·</span>
                      <span>{project.university}</span>
                    </div>

                    {/* Interactive Like & Comment Action Pills */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToggleLike}
                        className={`inline-flex items-center gap-1.5 h-[34px] px-3.5 rounded-full border text-[13px] font-medium tabular-nums transition-all cursor-pointer ${
                          project.isLikedByMe
                            ? "border-[#e11d48]/35 bg-[#e11d48]/8 text-[#e11d48]"
                            : "border-[var(--color-border-subtle)] bg-white text-[var(--color-secondary)] hover:border-black/35"
                        }`}
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill={project.isLikedByMe ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                        <span>{project.likesCount ?? 0}</span>
                      </button>

                      <a
                        href="#project-comments"
                        className="inline-flex items-center gap-1.5 h-[34px] px-3.5 rounded-full border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] tabular-nums hover:border-black/35 transition-colors"
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        <span>
                          {project.commentsCount ??
                            (project.comments ?? []).length}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* About This Project & Tools (Protected for Guests to prevent idea theft) */}
                {(project.description || project.tags.length > 0) && (
                  <div className="pt-5 border-t border-[var(--color-border-subtle)]/70">
                    {!isLoggedIn ? (
                      <div className="relative min-h-[220px] overflow-hidden rounded-[16px] border border-[var(--color-border-subtle)] bg-[#fafbfd] p-5 sm:p-6">
                        {/* Redacted decorative blocks only — zero real project text rendered in DOM for guests */}
                        <div
                          aria-hidden="true"
                          className="select-none pointer-events-none blur-[12px] opacity-30 space-y-3.5"
                        >
                          <div className="h-5 w-40 rounded-md bg-black/35" />
                          <div className="space-y-2">
                            <div className="h-3.5 w-full rounded bg-black/25" />
                            <div className="h-3.5 w-11/12 rounded bg-black/25" />
                            <div className="h-3.5 w-4/5 rounded bg-black/25" />
                            <div className="h-3.5 w-2/3 rounded bg-black/20" />
                          </div>
                          <div className="flex flex-wrap gap-2 pt-1">
                            <div className="h-6 w-16 rounded-md bg-black/25" />
                            <div className="h-6 w-20 rounded-md bg-black/25" />
                            <div className="h-6 w-14 rounded-md bg-black/25" />
                            <div className="h-6 w-24 rounded-md bg-black/25" />
                          </div>
                        </div>

                        {/* Centered IP-Protection Lock Overlay */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md p-4 sm:p-6 text-center">
                          <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[var(--color-action)]/10 text-[var(--color-action)]">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <rect
                                width="18"
                                height="11"
                                x="3"
                                y="11"
                                rx="2"
                                ry="2"
                              />
                              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                          </div>
                          <p className="mt-2.5 text-[15px] font-medium text-[var(--color-secondary)]">
                            {locale === "TH"
                              ? "รายละเอียดเชิงลึกและเครื่องมือที่ใช้ (สงวนสิทธิ์สำหรับสมาชิก)"
                              : "Full Technical Details & Tools (Members Only)"}
                          </p>
                          <p className="mt-1 max-w-[380px] text-[12.5px] text-[var(--color-text-muted)]">
                            {locale === "TH"
                              ? "เพื่อปกป้องไอเดียของนักศึกษา กรุณาเข้าสู่ระบบเพื่ออ่านรายละเอียดและเครื่องมือทั้งหมด"
                              : "To protect student intellectual property, please log in to view the full write-up and tools."}
                          </p>
                          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                            <Link
                              href="/login"
                              className="inline-flex items-center justify-center h-[36px] px-4 rounded-[9px] bg-[var(--color-action)] text-[13px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
                            >
                              {locale === "TH" ? "เข้าสู่ระบบ" : "Log In"}
                            </Link>
                            <Link
                              href="/signup"
                              className="inline-flex items-center justify-center h-[36px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors"
                            >
                              {locale === "TH" ? "สมัครสมาชิก" : "Sign Up"}
                            </Link>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-5">
                        {project.description && (
                          <div>
                            <h2 className="text-[17px] font-medium text-[var(--color-secondary)]">
                              {t.detailPage.aboutHeading}
                            </h2>
                            <p className="mt-2 text-[14.5px] leading-relaxed text-black/75 whitespace-pre-line">
                              {project.description}
                            </p>
                          </div>
                        )}

                        {project.tags.length > 0 && (
                          <div>
                            <h2 className="text-[15px] font-medium text-[var(--color-secondary)] mb-2">
                              {t.detailPage.toolsHeading}
                            </h2>
                            <div className="flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-[6px] bg-[#f2f4f8] px-2.5 py-1 text-[12.5px] font-medium text-black/75"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Project Progress Feed Section (Protected for Guests) */}
                <section className="pt-5 border-t border-[var(--color-border-subtle)]/70">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-[17px] font-medium text-[var(--color-secondary)]">
                        {locale === "TH"
                          ? `ความคืบหน้าโปรเจกต์ (${progressUpdates.length})`
                          : `Progress Feed (${progressUpdates.length})`}
                      </h2>
                      <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                        {locale === "TH"
                          ? "อัปเดตพัฒนาการล่าสุดพร้อมรูปภาพประกอบให้ผู้สนับสนุนติดตาม"
                          : "Photo-backed development updates shared with supporters."}
                      </p>
                    </div>
                    {isOwner && (
                      <button
                        type="button"
                        onClick={openCreateProgressModal}
                        className="inline-flex items-center gap-1.5 h-[36px] px-3.5 rounded-[8px] border border-[var(--color-action)]/40 bg-white text-[13px] font-medium text-[var(--color-action)] hover:bg-[var(--color-action)]/8 transition-colors cursor-pointer"
                      >
                        <span>+</span>
                        <span>
                          {locale === "TH" ? "โพสต์ความคืบหน้า" : "Post Update"}
                        </span>
                      </button>
                    )}
                  </div>

                  {!isLoggedIn ? (
                    <div className="mt-4 rounded-[16px] border border-[var(--color-border-subtle)] bg-[#fafbfd] px-5 py-7 text-center">
                      <div className="mx-auto flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[var(--color-action)]/10 text-[var(--color-action)]">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect
                            width="18"
                            height="11"
                            x="3"
                            y="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </div>
                      <p className="mt-2.5 text-[14.5px] font-medium text-[var(--color-secondary)]">
                        {locale === "TH"
                          ? "เข้าสู่ระบบเพื่อติดตาม Progress Feed ของโปรเจกต์นี้"
                          : "Sign in to view this project's Progress Feed"}
                      </p>
                      <p className="mt-1 text-[12.5px] text-[var(--color-text-muted)] max-w-[380px] mx-auto">
                        {locale === "TH"
                          ? "ดูภาพอัปเดตความคืบหน้า รายละเอียดแต่ละ Sprint และหลักฐานการทำงานจริงของทีม"
                          : "Protect team devlogs & milestone evidence — log in to follow every update."}
                      </p>
                      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                        <Link
                          href="/login"
                          className="inline-flex items-center justify-center h-[36px] px-4 rounded-[9px] bg-[var(--color-action)] text-[13px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
                        >
                          {locale === "TH" ? "เข้าสู่ระบบ" : "Log In"}
                        </Link>
                        <Link
                          href="/signup"
                          className="inline-flex items-center justify-center h-[36px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors"
                        >
                          {locale === "TH" ? "สมัครสมาชิก" : "Sign Up"}
                        </Link>
                      </div>
                    </div>
                  ) : progressUpdates.length === 0 ? (
                    <div className="mt-4 rounded-[16px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] px-5 py-9 text-center">
                      <p className="text-[14px] text-[var(--color-text-muted)]">
                        {locale === "TH"
                          ? "ยังไม่มีการอัปเดตความคืบหน้า กดปุ่มด้านบนเพื่อแชร์รูปและสรุปงานรอบล่าสุด"
                          : "No progress updates yet. Share your first milestone photo update with supporters."}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-4">
                      {progressUpdates.map((upd) => {
                        const isSinglePhoto = upd.images.length === 1;
                        return (
                          <div
                            key={upd.id}
                            role="button"
                            tabIndex={0}
                            onClick={() => {
                              setSelectedUpdate(upd);
                              setSelectedUpdatePhotoIdx(0);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedUpdate(upd);
                                setSelectedUpdatePhotoIdx(0);
                              }
                            }}
                            className="group rounded-[16px] border border-[var(--color-border-subtle)] bg-white p-4 sm:p-5 hover:border-black/30 hover:shadow-[0_10px_28px_-16px_rgba(15,23,42,0.18)] transition-all cursor-pointer text-left"
                          >
                            {isSinglePhoto ? (
                              <div className="flex flex-col sm:flex-row gap-4 items-start">
                                <div className="w-full sm:w-[230px] aspect-[16/10] shrink-0 overflow-hidden rounded-[12px] border border-[var(--color-border-subtle)]">
                                  <FullFrameImage
                                    src={upd.images[0].dataUrl}
                                    alt={upd.images[0].fileName}
                                  />
                                </div>
                                <div className="flex-1 min-w-0 space-y-1.5">
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                                      {upd.sprintTitle && (
                                        <span className="rounded-[5px] bg-[var(--color-action)]/10 px-2 py-0.5 text-[11px] font-medium text-[var(--color-action)]">
                                          {upd.sprintTitle}
                                        </span>
                                      )}
                                      <span className="text-[12px] text-[var(--color-text-muted)]">
                                        {upd.authorName} ·{" "}
                                        {new Date(
                                          upd.createdAt
                                        ).toLocaleDateString()}
                                      </span>
                                    </div>
                                    {isOwner && (
                                      <div
                                        className="flex items-center gap-1.5 shrink-0"
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        <button
                                          type="button"
                                          onClick={() =>
                                            openEditProgressModal(upd)
                                          }
                                          className="inline-flex items-center h-[28px] rounded-[7px] border border-[var(--color-border-subtle)] bg-white px-2.5 text-[11.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 hover:bg-neutral-50 transition-colors cursor-pointer"
                                        >
                                          {locale === "TH" ? "แก้ไข" : "Edit"}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setDeleteUpdateTarget(upd)
                                          }
                                          className="inline-flex items-center h-[28px] rounded-[7px] border border-[var(--color-status-error)]/25 bg-white px-2.5 text-[11.5px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/10 transition-colors cursor-pointer"
                                        >
                                          {locale === "TH" ? "ลบ" : "Delete"}
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                  <h3 className="text-[16px] font-medium text-[var(--color-secondary)]">
                                    {upd.title}
                                  </h3>
                                  <p className="text-[13.5px] text-black/75 leading-relaxed whitespace-pre-line">
                                    {upd.summary}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                                    {upd.sprintTitle && (
                                      <span className="rounded-[5px] bg-[var(--color-action)]/10 px-2 py-0.5 text-[11px] font-medium text-[var(--color-action)]">
                                        {upd.sprintTitle}
                                      </span>
                                    )}
                                    <span className="text-[12px] text-[var(--color-text-muted)]">
                                      {upd.authorName} ·{" "}
                                      {new Date(
                                        upd.createdAt
                                      ).toLocaleDateString()}
                                    </span>
                                  </div>
                                  {isOwner && (
                                    <div
                                      className="flex items-center gap-1.5 shrink-0"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => openEditProgressModal(upd)}
                                        className="inline-flex items-center h-[28px] rounded-[7px] border border-[var(--color-border-subtle)] bg-white px-2.5 text-[11.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 hover:bg-neutral-50 transition-colors cursor-pointer"
                                      >
                                        {locale === "TH" ? "แก้ไข" : "Edit"}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setDeleteUpdateTarget(upd)}
                                        className="inline-flex items-center h-[28px] rounded-[7px] border border-[var(--color-status-error)]/25 bg-white px-2.5 text-[11.5px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/10 transition-colors cursor-pointer"
                                      >
                                        {locale === "TH" ? "ลบ" : "Delete"}
                                      </button>
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <h3 className="text-[16px] font-medium text-[var(--color-secondary)]">
                                    {upd.title}
                                  </h3>
                                  <p className="mt-1 text-[13.5px] text-black/75 leading-relaxed whitespace-pre-line">
                                    {upd.summary}
                                  </p>
                                </div>
                                {upd.images.length > 0 && (
                                  <div
                                    className={`grid gap-2.5 pt-1 ${
                                      upd.images.length === 2
                                        ? "grid-cols-2"
                                        : "grid-cols-2 sm:grid-cols-3"
                                    }`}
                                  >
                                    {upd.images.map((img) => (
                                      <div
                                        key={img.id}
                                        className="aspect-[16/10] overflow-hidden rounded-[10px] border border-[var(--color-border-subtle)]"
                                      >
                                        <FullFrameImage
                                          src={img.dataUrl}
                                          alt={img.fileName}
                                        />
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </div>

              {/* Balanced Sticky Right Sidebar (Mobile: appears right BEFORE Comments; Desktop: sticky right column) */}
              <ProjectSidebarCards
                project={project}
                locale={locale}
                linksHeading={t.detailPage.linksHeading}
                isOwner={isOwner}
                onSupportClick={handleSupportClick}
              />

              {/* Comments Section (Mobile: below Sidebar; Desktop: left column below Progress Feed) */}
              <div className="lg:col-span-8">
                <ProjectCommentsSection
                  comments={project.comments ?? []}
                  currentUserId={currentUser.id}
                  currentUserName={currentUser.name}
                  locale={locale}
                  isLoggedIn={isLoggedIn}
                  onRequireAuth={() => openAuthGate("comment")}
                  onAddComment={async (content) => {
                    const updated = await projectService.addProjectComment(
                      project.slug,
                      {
                        authorId: currentUser.id,
                        authorName: currentUser.name,
                        content,
                      }
                    );
                    if (updated) setProject(updated);
                  }}
                  onUpdateComment={async (commentId, content) => {
                    const updated = await projectService.updateProjectComment(
                      project.slug,
                      commentId,
                      content
                    );
                    if (updated) setProject(updated);
                  }}
                  onDeleteComment={async (commentId) => {
                    const updated = await projectService.deleteProjectComment(
                      project.slug,
                      commentId
                    );
                    if (updated) setProject(updated);
                  }}
                />
              </div>
            </div>
          </article>
        )}
      </main>

      {/* Progress Create / Edit Modal */}
      {project && (
        <ProgressComposerModal
          open={showProgressModal}
          project={project}
          locale={locale}
          isEditing={Boolean(editingUpdateId)}
          maxPhotos={MAX_PROGRESS_PHOTOS}
          sprintId={progressSprintId}
          title={progressTitle}
          summary={progressSummary}
          images={progressImages}
          isProcessingPhotos={isProcessingPhotos}
          isSubmitting={isPostingProgress}
          error={progressError}
          fileInputRef={progressFileInputRef}
          onSprintChange={setProgressSprintId}
          onTitleChange={setProgressTitle}
          onSummaryChange={setProgressSummary}
          onUploadPhotos={handleUploadProgressPhotos}
          onRemovePhoto={(id) =>
            setProgressImages((prev) => prev.filter((item) => item.id !== id))
          }
          onClose={() => setShowProgressModal(false)}
          onSubmit={handleSubmitProgressUpdate}
        />
      )}

      {/* Progress Detail Pop-up Modal */}
      <ProgressDetailModal
        update={selectedUpdate}
        activePhotoIdx={selectedUpdatePhotoIdx}
        onSelectPhoto={setSelectedUpdatePhotoIdx}
        onClose={() => setSelectedUpdate(null)}
      />

      {/* Confirm Delete Project Modal */}
      <ConfirmDeleteModal
        open={confirmDeleteProject && Boolean(project)}
        title={
          locale === "TH" ? "ยืนยันการลบโปรเจกต์?" : "Delete this project?"
        }
        description={
          project
            ? locale === "TH"
              ? `คุณแน่ใจหรือไม่ว่าต้องการลบ "${project.title}" ข้อมูลทั้งหมดจะถูกลบออกอย่างถาวร`
              : `Are you sure you want to delete "${project.title}"? This action cannot be undone.`
            : ""
        }
        cancelLabel={locale === "TH" ? "ยกเลิก" : "Cancel"}
        confirmLabel={locale === "TH" ? "ยืนยันการลบ" : "Confirm Delete"}
        onCancel={() => setConfirmDeleteProject(false)}
        onConfirm={() => {
          if (!project) return;
          projectService.deleteMockProject(project.publicId);
          setConfirmDeleteProject(false);
          router.push("/profile");
        }}
      />

      {/* Confirm Delete Progress Update Modal */}
      <ConfirmDeleteModal
        open={Boolean(deleteUpdateTarget && project)}
        title={
          locale === "TH"
            ? "ยืนยันการลบโพสต์ความคืบหน้า?"
            : "Delete this progress update?"
        }
        description={
          deleteUpdateTarget
            ? locale === "TH"
              ? `คุณแน่ใจหรือไม่ว่าต้องการลบ "${deleteUpdateTarget.title}"`
              : `Are you sure you want to delete "${deleteUpdateTarget.title}"?`
            : ""
        }
        cancelLabel={locale === "TH" ? "ยกเลิก" : "Cancel"}
        confirmLabel={locale === "TH" ? "ยืนยันการลบ" : "Confirm Delete"}
        onCancel={() => setDeleteUpdateTarget(null)}
        onConfirm={async () => {
          if (!project || !deleteUpdateTarget) return;
          const updated = await projectService.deleteProjectProgressUpdate(
            project.slug,
            deleteUpdateTarget.id
          );
          if (updated) setProject(updated);
          if (selectedUpdate?.id === deleteUpdateTarget.id) {
            setSelectedUpdate(null);
          }
          setDeleteUpdateTarget(null);
        }}
      />
      {/* Full-Screen Gallery Image Lightbox */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 p-4 animate-fade-in-slide"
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
          <img
            src={lightboxImage.dataUrl}
            alt={lightboxImage.fileName}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-[14px] object-contain"
          />
        </div>
      )}

      {/* Guest Auth Gate Modal */}
      <AuthGateModal
        open={authGateOpen}
        reason={authGateReason}
        locale={locale}
        onClose={() => setAuthGateOpen(false)}
      />
    </div>
  );
}
