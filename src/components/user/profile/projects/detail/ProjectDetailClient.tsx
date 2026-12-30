"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { RichTextContent } from "@/components/shared/RichTextContent";
import { Skeleton } from "@/components/shared/Skeleton";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import {
  ProjectImageError,
  validateAndAutoResizeImage,
} from "@/lib/image-resize";
import {
  creatorNameToSlug,
  getStoredUserRole,
  type ActiveUserRole,
} from "@/lib/user-session";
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
import { AppNavbar } from "../../../shared/AppNavbar";
import {
  AuthGateModal,
  type AuthGateReason,
} from "../../../shared/AuthGateModal";
import { CreatorHoverCard } from "../../../student/public/CreatorHoverCard";
import { ProjectCommentsSection } from "./ProjectCommentsSection";
import { ProjectMediaGallery } from "./ProjectMediaGallery";
import { ProjectProgressFeed } from "./ProjectProgressFeed";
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
  const fromExplore = searchParams.get("from") === "explore";

  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<ActiveUserRole>("student");
  const [currentUser, setCurrentUser] = useState({
    id: STUDENT_PROFILE_MOCK.publicId,
    name: STUDENT_PROFILE_MOCK.displayName,
  });
  const [project, setProject] = useState<CreatedProjectDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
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
  const [isWishlisted, setIsWishlisted] = useState(false);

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
      setUserRole(getStoredUserRole());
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
          if (found?.sprints?.[0]) {
            setProgressSprintId(found.sprints[0].id);
          }
          if (found) {
            try {
              const rawWishlist = window.localStorage.getItem(
                "seeds_wishlist_projects"
              );
              const ids: string[] = rawWishlist ? JSON.parse(rawWishlist) : [];
              setIsWishlisted(ids.includes(found.publicId));
            } catch {
              // Ignore storage errors
            }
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
      if (e.key === "Escape") {
        setSelectedUpdate(null);
      }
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

  const openAuthGate = (reason: AuthGateReason) => {
    setAuthGateReason(reason);
    setAuthGateOpen(true);
  };

  const handleToggleWishlist = () => {
    if (!project) return;
    if (!isLoggedIn) {
      openAuthGate("interact");
      return;
    }
    setIsWishlisted((prev) => {
      const next = !prev;
      try {
        const raw = window.localStorage.getItem("seeds_wishlist_projects");
        const ids: string[] = raw ? JSON.parse(raw) : [];
        const updated = next
          ? Array.from(new Set([...ids, project.publicId]))
          : ids.filter((id) => id !== project.publicId);
        window.localStorage.setItem(
          "seeds_wishlist_projects",
          JSON.stringify(updated)
        );
      } catch {
        // Ignore storage errors
      }
      return next;
    });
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
  const isPublicCatalogItem = Boolean(
    project &&
      (project.publicId.startsWith("prj_pub_") ||
        project.publicId.startsWith("pub_proj_"))
  );
  const isOwner = Boolean(
    isLoggedIn &&
      userRole === "student" &&
      project &&
      !isPublicCatalogItem &&
      project.creatorName.trim().toLowerCase() ===
        currentUser.name.trim().toLowerCase()
  );
  const isPendingApproval = project?.status === "pending_approval";
  const progressUpdates = project?.progressUpdates ?? [];

  const activeNavRoute: "explore" | "profile" =
    fromExplore || !isOwner ? "explore" : "profile";

  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Loading Project Detail"
        className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 flex items-center justify-center gap-3">
          <div className="hidden sm:block w-[98px] shrink-0" />
          <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
          <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
        </div>

        <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-5 w-32 rounded-[6px]" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-9 w-24 rounded-[9px]" />
              <Skeleton className="h-9 w-24 rounded-[9px]" />
            </div>
          </div>

          <Skeleton className="h-[360px] sm:h-[480px] w-full rounded-[24px]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              <Skeleton className="h-8 w-3/4 rounded-[8px]" />
              <Skeleton className="h-5 w-full rounded-[6px]" />
              <Skeleton className="h-5 w-5/6 rounded-[6px]" />
              <Skeleton className="h-44 w-full rounded-[20px] mt-4" />
            </div>
            <div className="lg:col-span-4 space-y-4">
              <Skeleton className="h-52 w-full rounded-[20px]" />
              <Skeleton className="h-44 w-full rounded-[20px]" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)] overflow-x-clip">
      <AppNavbar
        activeRoute={activeNavRoute}
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
        isGuest={!isLoggedIn}
        onRequireAuth={() => openAuthGate("nav")}
      />

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20">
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
              href="/student/profile"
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
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={fromExplore || !isOwner ? "/explore" : "/student/profile"}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-black/75 hover:text-[var(--color-action)] transition-colors"
          >
            <span>←</span>
            <span>
              {fromExplore || !isOwner
                ? locale === "TH"
                  ? "กลับไปหน้า Explore"
                  : "Back to Explore"
                : t.detailPage.backToProfile}
            </span>
          </Link>

          {project && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-pressed={isWishlisted}
                className={`inline-flex items-center gap-1.5 h-[36px] px-3.5 rounded-[9px] border text-[13px] font-medium transition-colors cursor-pointer ${
                  isWishlisted
                    ? "border-[var(--color-action)]/45 bg-[var(--color-action)]/10 text-[var(--color-action)]"
                    : "border-[var(--color-border-subtle)] bg-white text-[var(--color-secondary)] hover:border-black/35"
                }`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill={isWishlisted ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                </svg>
                <span>
                  {isWishlisted
                    ? locale === "TH"
                      ? "อยู่ใน Wishlist"
                      : "Wishlisted"
                    : locale === "TH"
                      ? "เพิ่มใน Wishlist"
                      : "Wishlist"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 h-[36px] px-3.5 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {copiedLink ? (
                    <path d="M20 6 9 17l-5-5" />
                  ) : (
                    <>
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                    </>
                  )}
                </svg>
                <span>
                  {copiedLink
                    ? locale === "TH"
                      ? "คัดลอกลิงก์แล้ว"
                      : "Link Copied"
                    : locale === "TH"
                      ? "แชร์ลิงก์"
                      : "Share"}
                </span>
              </button>

              {isOwner && (
                <>
                  <Link
                    href={`/projects/create?edit=${project.publicId}`}
                    className="inline-flex items-center gap-1.5 h-[36px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                    <span>
                      {locale === "TH" ? "แก้ไขโปรเจกต์" : "Edit Project"}
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteProject(true)}
                    className="inline-flex items-center gap-1.5 h-[36px] px-4 rounded-[9px] border border-[var(--color-status-error)]/30 bg-white text-[13px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/10 transition-colors cursor-pointer"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                    <span>
                      {locale === "TH" ? "ลบโปรเจกต์" : "Delete Project"}
                    </span>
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
            <ProjectMediaGallery
              title={project.title}
              media={project.media}
              videoUrl={project.videoUrl}
              locale={locale}
            />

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
                      <CreatorHoverCard
                        creatorName={project.creatorName}
                        locale={locale}
                        placement="bottom-start"
                        fromProjectSlug={project.slug}
                      >
                        <Link
                          href={`/profile/${creatorNameToSlug(project.creatorName)}?from=${encodeURIComponent(`/projects/${project.slug}`)}`}
                          className="font-medium text-[var(--color-secondary)] hover:text-[var(--color-action)] hover:underline transition-colors"
                        >
                          {project.creatorName}
                        </Link>
                      </CreatorHoverCard>
                      {project.teamName && (
                        <>
                          <span>·</span>
                          <span>
                            {locale === "TH" ? "ทีม: " : "Team: "}
                            {project.teamName}
                          </span>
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
                            <RichTextContent
                              html={project.description}
                              className="mt-2.5 text-[14.5px] text-black/80"
                            />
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
                <ProjectProgressFeed
                  updates={progressUpdates}
                  locale={locale}
                  isLoggedIn={isLoggedIn}
                  isOwner={isOwner}
                  onCreateUpdate={openCreateProgressModal}
                  onEditUpdate={openEditProgressModal}
                  onDeleteUpdate={setDeleteUpdateTarget}
                  onSelectUpdate={(upd) => {
                    setSelectedUpdate(upd);
                    setSelectedUpdatePhotoIdx(0);
                  }}
                />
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
          router.push("/student/profile");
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
