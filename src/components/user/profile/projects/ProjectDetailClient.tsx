"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/shared/Skeleton";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import {
  ProjectImageError,
  validateAndAutoResizeImage,
} from "@/lib/image-resize";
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
  const [currentUser, setCurrentUser] = useState({
    id: STUDENT_PROFILE_MOCK.publicId,
    name: STUDENT_PROFILE_MOCK.displayName,
  });
  const [project, setProject] = useState<CreatedProjectDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImageId, setActiveImageId] = useState<string | null>(null);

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
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocale(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
    } catch {
      // Ignore storage errors
    }

    let cancelled = false;

    profileService
      .getMyProfile()
      .then((me) => {
        if (!cancelled) {
          setCurrentUser({ id: me.publicId, name: me.displayName });
        }
      })
      .catch(() => {});

    projectService
      .getProjectBySlug(slug)
      .then((found) => {
        if (!cancelled) {
          setProject(found);
          const cover = found?.media.find((m) => m.isCover) ?? found?.media[0];
          setActiveImageId(cover?.id ?? null);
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
    if (!selectedUpdate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedUpdate(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedUpdate]);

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

  const handleToggleLike = async () => {
    if (!project) return;
    const updated = await projectService.toggleProjectLike(project.slug);
    if (updated) setProject(updated);
  };

  const t = CREATE_PROJECT_TRANSLATIONS[locale];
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
      />

      <main className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20">
        {/* Admin Approval Pending Banner */}
        {(justCreated || isPendingApproval) && (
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

        {/* Top Action Bar: Back Link + Edit (Left) / Delete (Right) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/profile"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-black/75 hover:text-[var(--color-action)] transition-colors"
          >
            <span>←</span>
            <span>{t.detailPage.backToProfile}</span>
          </Link>

          {project && (
            <div className="flex items-center gap-2">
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
          <article className="mt-5 space-y-8 animate-fade-in-slide">
            {/* Hero Cover + Gallery Strip */}
            <div className="rounded-[24px] border border-[var(--color-border-subtle)] overflow-hidden bg-white shadow-xs">
              {activeImage && (
                <div className="aspect-[16/8.5] bg-[#f4f5f7] overflow-hidden">
                  <img
                    src={activeImage.dataUrl}
                    alt={project.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              {project.media.length > 1 && (
                <div className="p-4 border-t border-[var(--color-border-subtle)]/70 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                  {project.media.map((img) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImageId(img.id)}
                      className={`relative h-[64px] w-[92px] shrink-0 overflow-hidden rounded-[10px] border-2 bg-[#f4f5f7] transition-all cursor-pointer ${
                        activeImage?.id === img.id
                          ? "border-[var(--color-action)]"
                          : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img.dataUrl}
                        alt={img.fileName}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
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

                {project.description && (
                  <div className="pt-5 border-t border-[var(--color-border-subtle)]/70">
                    <h2 className="text-[17px] font-medium text-[var(--color-secondary)]">
                      {t.detailPage.aboutHeading}
                    </h2>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-black/75 whitespace-pre-line">
                      {project.description}
                    </p>
                  </div>
                )}

                {project.tags.length > 0 && (
                  <div className="pt-2">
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

                {/* Project Progress Feed Section */}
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
                  </div>

                  {progressUpdates.length === 0 ? (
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
                                <div className="w-full sm:w-[230px] aspect-[16/10] shrink-0 overflow-hidden rounded-[12px] border border-[var(--color-border-subtle)] bg-[#f4f5f7]">
                                  <img
                                    src={upd.images[0].dataUrl}
                                    alt={upd.images[0].fileName}
                                    className="h-full w-full object-contain"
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
                                        className="aspect-[16/10] overflow-hidden rounded-[10px] border border-[var(--color-border-subtle)] bg-[#f4f5f7]"
                                      >
                                        <img
                                          src={img.dataUrl}
                                          alt={img.fileName}
                                          className="h-full w-full object-contain"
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
              />

              {/* Comments Section (Mobile: below Sidebar; Desktop: left column below Progress Feed) */}
              <div className="lg:col-span-8">
                <ProjectCommentsSection
                  comments={project.comments ?? []}
                  currentUserId={currentUser.id}
                  currentUserName={currentUser.name}
                  locale={locale}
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
    </div>
  );
}
