"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import {
  formatFileSize,
  PROJECT_IMAGE_MAX_COUNT,
  ProjectImageError,
  validateAndAutoResizeImage,
} from "@/lib/image-resize";
import { profileService } from "@/services/user/profile.service";
import { projectService } from "@/services/user/project.service";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";
import type { StudentProfileDto } from "@/types/user/profile";
import type {
  ProjectMediaItemDto,
  ProjectSprintDto,
  ProjectStage,
  ProjectTeammateInviteDto,
} from "@/types/user/project-create";
import { AppNavbar } from "../../shared/AppNavbar";
import { CreateProjectStepper } from "./CreateProjectStepper";

interface CreateProjectPageClientProps {
  initialProfile: StudentProfileDto;
}

const LOCALE_STORAGE_KEY = "seeds_locale";
const MAX_TITLE_CHARS = 150;
const MAX_SHORT_DESC_CHARS = 200; // Jira PS-03 AC
const MAX_FULL_DESC_CHARS = 500;
const MAX_TEAM_MEMBERS = 5; // Including Project Owner (1 owner + up to 4 invited)

const CATEGORIES: CreatorDisciplineId[] = [
  "science-tech",
  "art-design",
  "film-animation",
  "game-development",
];

const STAGES: ProjectStage[] = [
  "idea",
  "prototype",
  "mvp",
  "early_traction",
  "growth",
];

function isValidOptionalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^https?:\/\/.+\..+/i.test(trimmed);
}

/**
 * 4-Step Create Project Wizard matching Figma Mockup - Create (260:254, 263:327)
 * and Jira PS-03 + PS-13 Acceptance Criteria.
 */
export function CreateProjectPageClient({
  initialProfile,
}: CreateProjectPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editProjectId = searchParams.get("edit");
  const isEditMode = Boolean(editProjectId);

  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [profile, setProfile] = useState<StudentProfileDto>(initialProfile);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Basic Info & Banner (PS-03)
  const [bannerImage, setBannerImage] = useState<ProjectMediaItemDto | null>(
    null
  );
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState<CreatorDisciplineId>("science-tech");
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [faculty, setFaculty] = useState(initialProfile.sso.faculty);
  const [academicYear] = useState("Year 3");

  // Step 2: Media Gallery & Details (PS-13 — independent from Step 1 Banner)
  const [media, setMedia] = useState<ProjectMediaItemDto[]>([]);
  const [activeGalleryId, setActiveGalleryId] = useState<string | null>(null);
  const [draggedImageId, setDraggedImageId] = useState<string | null>(null);
  const [isProcessingImages, setIsProcessingImages] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [figmaUrl, setFigmaUrl] = useState("");
  const [description, setDescription] = useState("");
  const [toolsInput, setToolsInput] = useState("");

  // Step 3: Stage, Funding Plan & Teammates (includes 1 mock approved teammate for preview)
  const [stage, setStage] = useState<ProjectStage>("prototype");
  const [fundingGoal, setFundingGoal] = useState("");
  const [fundingDeadline, setFundingDeadline] = useState("");
  const [teamName, setTeamName] = useState("");
  const [teammates, setTeammates] = useState<ProjectTeammateInviteDto[]>([
    {
      name: "Nicha Wong",
      email: "nicha.won@kmutt.ac.th",
      position: "UI/UX Designer",
      status: "approved",
    },
  ]);
  const [teammateEmail, setTeammateEmail] = useState("");
  const [teammatePosition, setTeammatePosition] = useState("");
  const [teammateError, setTeammateError] = useState<string | null>(null);

  // Step 3: Sprint Plan / Milestones
  const [sprints, setSprints] = useState<ProjectSprintDto[]>([
    {
      id: "spr_default_1",
      title: "Sprint 1: Core Prototype",
      targetDate: "",
      deliverable: "Working UI + core feature demo",
      budgetThb: null,
      status: "in_progress",
    },
  ]);
  const [sprintTitleDraft, setSprintTitleDraft] = useState("");
  const [sprintDateDraft, setSprintDateDraft] = useState("");
  const [sprintDeliverableDraft, setSprintDeliverableDraft] = useState("");
  const [sprintBudgetDraft, setSprintBudgetDraft] = useState("");
  const [sprintError, setSprintError] = useState<string | null>(null);

  // Feedback & Submission
  const [stepError, setStepError] = useState<string | null>(null);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bannerInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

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
      .then((fresh) => {
        if (!cancelled) {
          setProfile(fresh);
          setFaculty((prev) => prev || fresh.sso.faculty);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  // Pre-fill all fields when editing an existing project (`/projects/create?edit=<publicId>`)
  useEffect(() => {
    if (!editProjectId) return;
    const existing = projectService.getMockProjectById(editProjectId);
    if (!existing) return;

    const cover =
      existing.media.find((m) => m.isCover) ?? existing.media[0] ?? null;
    const gallery = existing.media.filter((m) => m.id !== cover?.id);

    setBannerImage(cover);
    setMedia(gallery);
    setActiveGalleryId(gallery[0]?.id ?? null);
    setTitle(existing.title);
    setTagline(existing.tagline);
    setCategory(existing.category);
    setFaculty(existing.faculty);
    setVideoUrl(existing.videoUrl || "");
    setGithubUrl(existing.githubUrl || "");
    setFigmaUrl(existing.figmaUrl || "");
    setDescription(existing.description || "");
    setToolsInput((existing.tags ?? []).join(", "));
    setStage(existing.stage);
    setFundingGoal(
      existing.fundingGoalThb ? String(existing.fundingGoalThb) : ""
    );
    setFundingDeadline(existing.fundingDeadline || "");
    setTeamName(existing.teamName || "");
    setTeammates(existing.teammates ?? []);
    setSprints(existing.sprints ?? []);
  }, [editProjectId]);

  const handleAddSprint = () => {
    setSprintError(null);
    const trimmedTitle = sprintTitleDraft.trim();
    const trimmedDeliverable = sprintDeliverableDraft.trim();
    if (!trimmedTitle) {
      setSprintError(
        locale === "TH"
          ? "กรุณาระบุชื่อ Sprint เช่น Sprint 2: ทดสอบกับผู้ใช้จริง"
          : "Please enter a Sprint name (e.g. Sprint 2: User Testing)."
      );
      return;
    }
    const parsedBudget = Number(sprintBudgetDraft);
    const newSprint: ProjectSprintDto = {
      id: `spr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: trimmedTitle,
      targetDate: sprintDateDraft,
      deliverable:
        trimmedDeliverable ||
        (locale === "TH" ? "ส่งมอบความคืบหน้าตามแผน" : "Milestone deliverable"),
      budgetThb:
        Number.isFinite(parsedBudget) && parsedBudget > 0 ? parsedBudget : null,
      status: "planned",
    };
    setSprints((prev) => [...prev, newSprint]);
    setSprintTitleDraft("");
    setSprintDateDraft("");
    setSprintDeliverableDraft("");
    setSprintBudgetDraft("");
  };

  const handleLocaleChange = (nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale.toLowerCase();
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors
    }
  };

  const t = CREATE_PROJECT_TRANSLATIONS[locale];
  const isVerifiedStudent =
    profile.role === "student" && Boolean(profile.sso.verifiedAt);

  // Step 1 Banner upload (separate from Step 2 Gallery)
  const handleBannerUpload = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    setMediaError(null);
    setStepError(null);
    setIsProcessingImages(true);
    try {
      const resized = await validateAndAutoResizeImage(file);
      setBannerImage({ ...resized, isCover: true });
    } catch (err) {
      if (err instanceof ProjectImageError) {
        if (err.code === "INVALID_TYPE") {
          setMediaError(`${err.fileName}: ${t.step2.errors.invalidType}`);
        } else if (err.code === "FILE_TOO_LARGE") {
          setMediaError(
            `${err.fileName}: ${t.step2.errors.fileTooLargePrefix}${err.sizeMb}${t.step2.errors.fileTooLargeSuffix}`
          );
        } else {
          setMediaError(`${err.fileName}: ${t.step2.errors.imageLoadFailed}`);
        }
      } else {
        setMediaError(t.step2.errors.imageLoadFailed);
      }
    } finally {
      setIsProcessingImages(false);
    }
  };

  // Step 2 Gallery upload + PS-13 validation + Canvas auto-resize
  const processGalleryFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setMediaError(null);
    setStepError(null);

    const remainingSlots = PROJECT_IMAGE_MAX_COUNT - media.length;
    if (remainingSlots <= 0) {
      setMediaError(t.step2.errors.maxImagesReached);
      return;
    }

    const fileArray = Array.from(files);
    if (fileArray.length > remainingSlots) {
      setMediaError(t.step2.errors.maxImagesReached);
    }

    const toProcess = fileArray.slice(0, remainingSlots);
    setIsProcessingImages(true);

    const newlyProcessed: ProjectMediaItemDto[] = [];
    let firstError: string | null = null;

    for (const file of toProcess) {
      try {
        const resized = await validateAndAutoResizeImage(file);
        newlyProcessed.push({
          ...resized,
          isCover: false,
        });
      } catch (err) {
        if (err instanceof ProjectImageError) {
          if (err.code === "INVALID_TYPE") {
            firstError = `${err.fileName}: ${t.step2.errors.invalidType}`;
          } else if (err.code === "FILE_TOO_LARGE") {
            firstError = `${err.fileName}: ${t.step2.errors.fileTooLargePrefix}${err.sizeMb}${t.step2.errors.fileTooLargeSuffix}`;
          } else {
            firstError = `${err.fileName}: ${t.step2.errors.imageLoadFailed}`;
          }
        } else {
          firstError = t.step2.errors.imageLoadFailed;
        }
      }
    }

    if (firstError) {
      setMediaError(firstError);
    }

    if (newlyProcessed.length > 0) {
      setMedia((prev) => {
        const combined = [...prev, ...newlyProcessed].slice(
          0,
          PROJECT_IMAGE_MAX_COUNT
        );
        if (!activeGalleryId) {
          setActiveGalleryId(combined[0]?.id ?? null);
        }
        return combined;
      });
    }

    setIsProcessingImages(false);
  };

  const handleRemoveImage = (targetId: string) => {
    setMedia((prev) => {
      const next = prev.filter((item) => item.id !== targetId);
      if (activeGalleryId === targetId) {
        setActiveGalleryId(next[0]?.id ?? null);
      }
      return next;
    });
  };

  const handleReorderImages = (fromId: string, toId: string) => {
    if (fromId === toId) return;
    setMedia((prev) => {
      const fromIdx = prev.findIndex((m) => m.id === fromId);
      const toIdx = prev.findIndex((m) => m.id === toId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return next;
    });
  };

  const handleMoveImageByOffset = (id: string, offset: -1 | 1) => {
    setMedia((prev) => {
      const idx = prev.findIndex((m) => m.id === id);
      const targetIdx = idx + offset;
      if (idx === -1 || targetIdx < 0 || targetIdx >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
  };

  const activeGalleryImage =
    media.find((item) => item.id === activeGalleryId) ?? media[0] ?? null;

  // Step 1 -> Step 2 validation (Banner Image + PS-03 AC required fields)
  const handleNextFromStep1 = () => {
    setStepError(null);
    if (!bannerImage) {
      setStepError(
        locale === "TH"
          ? "กรุณาอัปโหลดภาพแบนเนอร์ของผลงาน"
          : "Please upload a banner image for your project."
      );
      return;
    }
    if (!title.trim()) {
      setStepError(t.step1.errors.titleRequired);
      return;
    }
    if (!tagline.trim()) {
      setStepError(t.step1.errors.shortDescRequired);
      return;
    }
    if (tagline.trim().length > MAX_SHORT_DESC_CHARS) {
      setStepError(t.step1.errors.shortDescTooLong);
      return;
    }
    if (!category) {
      setStepError(t.step1.errors.categoryRequired);
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Step 2 -> Step 3 validation
  const handleNextFromStep2 = () => {
    setStepError(null);
    if (
      !isValidOptionalUrl(videoUrl) ||
      !isValidOptionalUrl(githubUrl) ||
      !isValidOptionalUrl(figmaUrl)
    ) {
      setStepError(t.step2.errors.invalidUrl);
      return;
    }
    setStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalTeamMembers = 1 + teammates.length;
  const isTeamFull = totalTeamMembers >= MAX_TEAM_MEMBERS;

  const handleAddTeammate = () => {
    setTeammateError(null);
    if (isTeamFull) {
      setTeammateError(
        locale === "TH"
          ? `เพิ่มสมาชิกทีมได้สูงสุด ${MAX_TEAM_MEMBERS} คน (รวมเจ้าของโปรเจกต์)`
          : `Maximum ${MAX_TEAM_MEMBERS} team members allowed (including owner).`
      );
      return;
    }
    const email = teammateEmail.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setTeammateError(
        locale === "TH"
          ? "กรุณากรอกอีเมลให้ถูกต้อง (เช่น friend@kmutt.ac.th) เพื่อส่งคำเชิญทางอีเมล"
          : "Please enter a valid email address (e.g. friend@kmutt.ac.th) to send an approval invite."
      );
      return;
    }
    if (email.toLowerCase() === profile.sso.universityEmail.toLowerCase()) {
      setTeammateError(
        locale === "TH"
          ? "อีเมลนี้คือเจ้าของโปรเจกต์อยู่แล้ว"
          : "This email is already the project owner."
      );
      return;
    }
    if (teammates.some((tm) => tm.email.toLowerCase() === email.toLowerCase())) {
      setTeammateError(
        locale === "TH"
          ? "เพิ่มอีเมลนี้ในรายการคำเชิญแล้ว"
          : "This teammate has already been added."
      );
      return;
    }
    setTeammates((prev) => [
      ...prev,
      {
        email,
        position: teammatePosition.trim() || "Member",
        status: "pending",
      },
    ]);
    setTeammateEmail("");
    setTeammatePosition("");
  };

  // Step 3 -> Step 4 validation (DB funding_rounds: closes_at required & future if fundingGoal > 0)
  const handleNextFromStep3 = () => {
    setStepError(null);
    const parsedGoal = Number(fundingGoal);
    if (fundingGoal.trim() && (!Number.isFinite(parsedGoal) || parsedGoal <= 0)) {
      setStepError(
        locale === "TH"
          ? "เป้าหมายการระดมทุนต้องมากกว่า 0 บาท"
          : "Funding goal must be greater than 0 THB."
      );
      return;
    }
    if (parsedGoal > 0 && !fundingDeadline) {
      setStepError(
        locale === "TH"
          ? "กรุณาระบุวันสิ้นสุดการระดมทุนเมื่อตั้งเป้าหมายทุน"
          : "Please select a funding deadline when setting a funding goal."
      );
      return;
    }
    if (fundingDeadline) {
      const todayStr = new Date().toISOString().split("T")[0];
      if (fundingDeadline <= todayStr) {
        setStepError(
          locale === "TH"
            ? "วันสิ้นสุดการระดมทุนต้องเป็นวันในอนาคต"
            : "Funding deadline must be a future date."
        );
        return;
      }
    }
    setStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePublish = async () => {
    setStepError(null);
    setIsSubmitting(true);

    const parsedTags = toolsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 12);

    const parsedFunding = Number(fundingGoal);

    const allMedia: ProjectMediaItemDto[] = bannerImage
      ? [bannerImage, ...media]
      : media;

    const payload = {
      title: title.trim(),
      tagline: tagline.trim(),
      category,
      academicYear: academicYear.trim() || "Year 3",
      faculty: faculty.trim() || profile.sso.faculty,
      media: allMedia,
      coverMediaId: bannerImage?.id ?? media[0]?.id ?? null,
      videoUrl: videoUrl.trim(),
      githubUrl: githubUrl.trim(),
      figmaUrl: figmaUrl.trim(),
      description: description.trim(),
      tags: parsedTags,
      stage,
      fundingGoalThb:
        Number.isFinite(parsedFunding) && parsedFunding > 0
          ? parsedFunding
          : null,
      fundingDeadline,
      teamName: teamName.trim() || undefined,
      teammates,
      sprints,
    };

    try {
      if (isEditMode && editProjectId) {
        const updated = await projectService.updateProject(
          editProjectId,
          payload
        );
        router.push(`/projects/${updated.slug}?updated=1`);
        return;
      }

      const created = await projectService.createProject(payload, {
        creatorName: profile.displayName,
        university: profile.sso.university,
      });

      // PS-03 AC: Redirect to the newly created project page (with Admin Approval notice)
      router.push(`/projects/${created.slug}?created=1`);
    } catch {
      setStepError(t.step4.errorGeneric);
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full h-[44px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-4 text-[14px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all";

  const labelClass =
    "block text-[14px] sm:text-[14.5px] font-medium text-[var(--color-secondary)]";

  const optionalTag = (
    <span className="ml-1.5 text-[12px] font-normal text-[var(--color-text-muted)]">
      {locale === "TH" ? "(ไม่บังคับ)" : "(Optional)"}
    </span>
  );

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)] overflow-x-clip">
      <AppNavbar
        activeRoute="profile"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
      />

      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20">
        {/* Back Link */}
        <Link
          href="/profile"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-black/75 hover:text-[var(--color-action)] transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>{t.backToProfile}</span>
        </Link>

        {/* Page Title */}
        <h1 className="mt-4 text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-[var(--color-secondary)]">
          {isEditMode
            ? locale === "TH"
              ? "แก้ไขโปรเจกต์"
              : "Edit Project"
            : t.pageTitle}
        </h1>

        {/* Verified Student Guard (PS-03 AC) */}
        {!isVerifiedStudent ? (
          <div className="mt-8 rounded-[24px] border border-[var(--color-border-subtle)] bg-[#fafbfd] p-8 sm:p-12 text-center animate-fade-in-slide">
            <h2 className="text-[20px] font-medium text-[var(--color-secondary)]">
              {t.verifiedOnlyNotice.title}
            </h2>
            <p className="mt-2 mx-auto max-w-[480px] text-[14px] text-[var(--color-text-muted)]">
              {t.verifiedOnlyNotice.description}
            </p>
            <Link
              href="/profile"
              className="mt-6 inline-flex items-center justify-center h-[42px] px-6 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
            >
              {t.verifiedOnlyNotice.button}
            </Link>
          </div>
        ) : (
          <>
            {/* 4-Step Progress Stepper */}
            <div className="mt-4 sm:mt-6">
              <CreateProjectStepper
                currentStep={step}
                labels={t.steps}
                onStepClick={(target) => {
                  setStepError(null);
                  setStep(target);
                }}
              />
            </div>

            {/* Main Wizard Card (Figma rounded-[30px]) */}
            <div className="mt-6 rounded-[24px] sm:rounded-[30px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_14px_38px_-24px_rgba(15,23,42,0.12)]">
              {stepError && (
                <div
                  role="alert"
                  className="mb-5 rounded-[12px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/6 px-4 py-3 text-[13.5px] font-medium text-[var(--color-status-error)] animate-fade-in-slide"
                >
                  {stepError}
                </div>
              )}

              {/* ==================== STEP 1: BASIC INFO & BANNER ==================== */}
              {step === 1 && (
                <div key="step-1" className="space-y-6 animate-fade-in-slide">
                  <div>
                    <h2 className="text-[19px] sm:text-[21px] font-medium text-[var(--color-secondary)]">
                      {t.step1.heading}
                    </h2>
                    <p className="mt-0.5 text-[13px] font-normal text-[var(--color-text-muted)]">
                      {locale === "TH"
                        ? "ช่องที่มีเครื่องหมาย * จำเป็นต้องกรอกก่อนไปขั้นตอนถัดไป"
                        : "Fields marked with * are required to continue."}
                    </p>
                  </div>

                  {/* Banner Dropzone (Required * + Fixed Height + Translucent Hover Overlay) */}
                  <div>
                    <label className={labelClass}>
                      {t.step1.bannerLabel}
                      <span className="text-[var(--color-status-error)]">
                        {" "}
                        *
                      </span>
                    </label>
                    <input
                      ref={bannerInputRef}
                      type="file"
                      accept="image/jpeg,image/png"
                      onChange={(e) => {
                        handleBannerUpload(e.target.files);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />

                    {bannerImage ? (
                      <button
                        type="button"
                        onClick={() => bannerInputRef.current?.click()}
                        disabled={isProcessingImages}
                        className="mt-2 relative block overflow-hidden rounded-[20px] border border-[var(--color-border-subtle)] w-full h-[210px] sm:h-[230px] bg-neutral-100 group cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[var(--color-action)]/40"
                      >
                        <img
                          src={bannerImage.dataUrl}
                          alt={bannerImage.fileName}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        {/* Soft translucent hover overlay matching avatar hover UX */}
                        <span className="absolute inset-0 bg-black/35 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                          <span className="inline-flex items-center gap-2 rounded-[10px] border border-white/40 bg-white/20 backdrop-blur-md px-4 py-2 text-[13.5px] font-medium text-white shadow-sm">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                              <circle cx="12" cy="13" r="3" />
                            </svg>
                            <span>{t.step1.changeBanner}</span>
                          </span>
                        </span>
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-[8px] bg-black/55 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white">
                          <span>Banner</span>
                          <span className="text-white/60">·</span>
                          <span className="tabular-nums">
                            {formatFileSize(bannerImage.resizedSizeBytes)} (
                            {bannerImage.width}×{bannerImage.height})
                          </span>
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => bannerInputRef.current?.click()}
                        disabled={isProcessingImages}
                        className="mt-2 flex flex-col items-center justify-center w-full h-[210px] sm:h-[230px] rounded-[20px] border-2 border-dashed border-black/30 bg-[#f1f2f4] hover:bg-[#e9ecf1] hover:border-[var(--color-action)] transition-all cursor-pointer px-4 text-center"
                      >
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-black/70"
                          aria-hidden="true"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="17 8 12 3 7 8" />
                          <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                        <span className="mt-2.5 text-[15px] font-medium text-[var(--color-secondary)]">
                          {isProcessingImages
                            ? t.step2.resizingNotice
                            : t.step1.bannerPlaceholder}
                        </span>
                        <span className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                          {t.step1.bannerHint}
                        </span>
                      </button>
                    )}

                    {mediaError && (
                      <p
                        role="alert"
                        className="mt-2 text-[12.5px] font-medium text-[var(--color-status-error)]"
                      >
                        {mediaError}
                      </p>
                    )}
                  </div>

                  {/* Project Name * */}
                  <div>
                    <label htmlFor="create-title" className={labelClass}>
                      {t.step1.projectNameLabel}
                      <span className="text-[var(--color-status-error)]">
                        {" "}
                        *
                      </span>
                    </label>
                    <input
                      id="create-title"
                      type="text"
                      maxLength={MAX_TITLE_CHARS}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={t.step1.projectNamePlaceholder}
                      className={inputClass}
                    />
                  </div>

                  {/* Short Description / Hook * (Max 200 chars per PS-03 AC) */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2">
                      <label htmlFor="create-tagline" className={labelClass}>
                        {t.step1.shortDescLabel}
                        <span className="text-[var(--color-status-error)]">
                          {" "}
                          *
                        </span>
                      </label>
                      <span
                        className={`text-[11.5px] sm:text-[12px] tabular-nums whitespace-nowrap shrink-0 ${
                          tagline.length > MAX_SHORT_DESC_CHARS
                            ? "font-medium text-[var(--color-status-error)]"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        {tagline.length}/{MAX_SHORT_DESC_CHARS}
                        <span className="hidden sm:inline">
                          {" "}
                          · {t.step1.shortDescMaxHint}
                        </span>
                      </span>
                    </div>
                    <input
                      id="create-tagline"
                      type="text"
                      maxLength={MAX_SHORT_DESC_CHARS}
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      placeholder={t.step1.shortDescPlaceholder}
                      className={inputClass}
                    />
                  </div>

                  {/* Category * — Custom Dropdown that ALWAYS opens downwards */}
                  <div className="relative">
                    <label className={labelClass}>
                      {t.step1.categoryLabel}
                      <span className="text-[var(--color-status-error)]">
                        {" "}
                        *
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setCategoryMenuOpen((prev) => !prev)}
                      aria-haspopup="listbox"
                      aria-expanded={categoryMenuOpen}
                      className="mt-1.5 flex items-center justify-between w-full h-[44px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-4 text-left text-[14px] sm:text-[15px] font-medium text-[var(--color-secondary)] hover:border-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all cursor-pointer"
                    >
                      <span>{t.categories[category]}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`text-black/65 transition-transform duration-200 ${
                          categoryMenuOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>

                    {categoryMenuOpen && (
                      <div
                        role="listbox"
                        aria-label={t.step1.categoryLabel}
                        className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.18)] animate-fade-in-slide"
                      >
                        {CATEGORIES.map((cat) => {
                          const isSelected = category === cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setCategory(cat);
                                setCategoryMenuOpen(false);
                              }}
                              className={`flex items-center justify-between w-full rounded-[8px] px-3.5 py-2.5 text-left text-[14px] font-medium text-[var(--color-secondary)] transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-black/[0.06]"
                                  : "hover:bg-neutral-50"
                              }`}
                            >
                              <span>{t.categories[cat]}</span>
                              {isSelected && (
                                <span className="text-[12px]">✓</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Step 1 Footer CTA (Responsive) */}
                  <div className="pt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextFromStep1}
                      className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] py-2.5 px-6 rounded-[10px] bg-[var(--color-secondary)] text-[14px] sm:text-[15px] font-medium text-white text-center hover:bg-black/85 transition-colors cursor-pointer"
                    >
                      {t.step1.nextButton}
                    </button>
                  </div>
                </div>
              )}

              {/* ==================== STEP 2: UPLOAD MEDIA & DETAILS (PS-13) ==================== */}
              {step === 2 && (
                <div key="step-2" className="space-y-6 animate-fade-in-slide">
                  <div>
                    <h2 className="text-[19px] sm:text-[21px] font-medium text-[var(--color-secondary)]">
                      {t.step2.heading}
                    </h2>
                    <p className="mt-0.5 text-[13px] font-normal text-[var(--color-text-muted)]">
                      {locale === "TH"
                        ? "อัปโหลดรูปประกอบ ลิงก์ต้นแบบ และรายละเอียดเพิ่มเติมเพื่อให้ผลงานน่าสนใจ"
                        : "Add gallery images, prototype links, and extra context to make your project stand out."}
                    </p>
                  </div>

                  {/* Multi-Image Gallery (Independent from Banner — no Set Cover, non-capsule Add button) */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label className={labelClass}>
                        {t.step2.galleryLabel}
                        {optionalTag}
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[12.5px] font-medium text-[var(--color-text-muted)] tabular-nums">
                          {media.length}/{PROJECT_IMAGE_MAX_COUNT}
                        </span>
                        {media.length > 0 &&
                          media.length < PROJECT_IMAGE_MAX_COUNT && (
                            <button
                              type="button"
                              onClick={() => galleryInputRef.current?.click()}
                              disabled={isProcessingImages}
                              className="inline-flex items-center gap-1.5 h-[32px] px-3 rounded-[8px] border border-[var(--color-border-subtle)] bg-white text-[12.5px] font-medium text-[var(--color-secondary)] hover:border-[var(--color-action)] hover:text-[var(--color-action)] transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <span>+</span>
                              <span>
                                {locale === "TH" ? "เพิ่มรูปภาพ" : "Add Images"}
                              </span>
                            </button>
                          )}
                        {media.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setMedia([]);
                              setActiveGalleryId(null);
                              setMediaError(null);
                            }}
                            disabled={isProcessingImages}
                            className="inline-flex items-center gap-1 h-[32px] px-3 rounded-[8px] border border-[var(--color-status-error)]/25 bg-[var(--color-status-error)]/6 text-[12.5px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/12 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {locale === "TH" ? "ล้างรูปทั้งหมด" : "Clear All"}
                          </button>
                        )}
                      </div>
                    </div>

                    <input
                      ref={galleryInputRef}
                      type="file"
                      accept="image/jpeg,image/png"
                      multiple
                      onChange={(e) => {
                        processGalleryFiles(e.target.files);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />

                    {/* Fixed-Height Main Preview Box (replaces empty dropzone once images exist) */}
                    {activeGalleryImage ? (
                      <div className="mt-2 relative overflow-hidden rounded-[20px] border border-[var(--color-border-subtle)] w-full h-[220px] sm:h-[250px] bg-neutral-100">
                        <img
                          src={activeGalleryImage.dataUrl}
                          alt={activeGalleryImage.fileName}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-[8px] bg-black/55 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white">
                          <span className="max-w-[200px] truncate">
                            {activeGalleryImage.fileName}
                          </span>
                          <span className="text-white/60">·</span>
                          <span className="tabular-nums">
                            {formatFileSize(
                              activeGalleryImage.originalSizeBytes
                            )}{" "}
                            →{" "}
                            {formatFileSize(
                              activeGalleryImage.resizedSizeBytes
                            )}
                          </span>
                        </span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => galleryInputRef.current?.click()}
                        disabled={isProcessingImages}
                        className="mt-2 flex flex-col items-center justify-center w-full h-[220px] sm:h-[250px] rounded-[20px] border-2 border-dashed border-black/30 bg-[#f1f2f4] hover:bg-[#e9ecf1] hover:border-[var(--color-action)] transition-all cursor-pointer px-4 text-center disabled:opacity-55 disabled:cursor-not-allowed"
                      >
                        <svg
                          width="26"
                          height="26"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-black/70"
                          aria-hidden="true"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="17 8 12 3 7 8" />
                          <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                        <span className="mt-2 text-[14.5px] font-medium text-[var(--color-secondary)]">
                          {isProcessingImages
                            ? t.step2.resizingNotice
                            : `${t.step2.galleryUploadTitle} (${media.length}/${PROJECT_IMAGE_MAX_COUNT})`}
                        </span>
                        <span className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                          {t.step2.galleryUploadSubtitle}
                        </span>
                      </button>
                    )}

                    {mediaError && (
                      <p
                        role="alert"
                        className="mt-2 text-[12.5px] font-medium text-[var(--color-status-error)] animate-fade-in-slide"
                      >
                        {mediaError}
                      </p>
                    )}

                    {/* Compact Draggable & Reorderable Thumbnail Strip (no Set Cover) */}
                    {media.length > 0 && (
                      <div className="mt-3">
                        <p className="mb-2 text-[11.5px] text-[var(--color-text-muted)]">
                          {locale === "TH"
                            ? "ลากรูปหรือกดลูกศร ← → เพื่อจัดเรียงลำดับ · คลิกที่รูปเพื่อดูตัวอย่าง"
                            : "Drag thumbnails or use ← → arrows to reorder · Click to preview"}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {media.map((item, idx) => {
                            const isPreviewed =
                              activeGalleryImage?.id === item.id;
                            return (
                              <div
                                key={item.id}
                                draggable
                                onDragStart={() => setDraggedImageId(item.id)}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => {
                                  if (draggedImageId) {
                                    handleReorderImages(
                                      draggedImageId,
                                      item.id
                                    );
                                  }
                                  setDraggedImageId(null);
                                }}
                                onDragEnd={() => setDraggedImageId(null)}
                                onClick={() => setActiveGalleryId(item.id)}
                                className={`group relative w-[112px] sm:w-[122px] shrink-0 overflow-hidden rounded-[10px] border-2 bg-white transition-all cursor-grab active:cursor-grabbing ${
                                  isPreviewed
                                    ? "border-[var(--color-action)] shadow-sm"
                                    : "border-[var(--color-border-subtle)] hover:border-black/35"
                                } ${draggedImageId === item.id ? "opacity-50 scale-95" : ""}`}
                              >
                                <div className="h-[70px] w-full overflow-hidden bg-neutral-100 relative">
                                  <img
                                    src={item.dataUrl}
                                    alt={item.fileName}
                                    className="h-full w-full object-cover pointer-events-none"
                                  />
                                  <span className="absolute bottom-1 left-1 rounded bg-black/65 px-1.5 py-0.5 text-[9.5px] font-medium text-white tabular-nums">
                                    #{idx + 1}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRemoveImage(item.id);
                                    }}
                                    aria-label={t.step2.removeImage}
                                    className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/65 text-white text-[11px] hover:bg-[var(--color-status-error)] transition-colors cursor-pointer"
                                  >
                                    ×
                                  </button>
                                </div>

                                {/* Compact Reorder Footer */}
                                <div className="px-1.5 py-1 flex items-center justify-between gap-1 bg-white">
                                  <span className="text-[9.5px] text-[var(--color-text-muted)] tabular-nums truncate">
                                    {formatFileSize(item.resizedSizeBytes)}
                                  </span>

                                  <div className="flex items-center gap-0.5 shrink-0">
                                    <button
                                      type="button"
                                      disabled={idx === 0}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleMoveImageByOffset(item.id, -1);
                                      }}
                                      aria-label="Move left"
                                      className="flex h-5 w-5 items-center justify-center rounded border border-black/10 text-[10px] text-black/65 hover:bg-black/5 disabled:opacity-25 cursor-pointer disabled:cursor-default"
                                    >
                                      ←
                                    </button>
                                    <button
                                      type="button"
                                      disabled={idx === media.length - 1}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleMoveImageByOffset(item.id, 1);
                                      }}
                                      aria-label="Move right"
                                      className="flex h-5 w-5 items-center justify-center rounded border border-black/10 text-[10px] text-black/65 hover:bg-black/5 disabled:opacity-25 cursor-pointer disabled:cursor-default"
                                    >
                                      →
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}

                          {/* Clean Square Dashed "+ Add" Tile at end of strip */}
                          {media.length < PROJECT_IMAGE_MAX_COUNT && (
                            <button
                              type="button"
                              onClick={() => galleryInputRef.current?.click()}
                              disabled={isProcessingImages}
                              className="flex flex-col items-center justify-center w-[112px] sm:w-[122px] min-h-[100px] shrink-0 rounded-[10px] border-2 border-dashed border-black/20 bg-[#fafbfd] text-[var(--color-text-muted)] hover:border-[var(--color-action)] hover:text-[var(--color-action)] transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <span className="text-[20px] leading-none">
                                +
                              </span>
                              <span className="mt-1 text-[11px] font-medium">
                                {locale === "TH" ? "เพิ่มรูป" : "Add Photo"}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Presentation Video URL */}
                  <div>
                    <label htmlFor="create-video-url" className={labelClass}>
                      {t.step2.videoUrlLabel}
                      {optionalTag}
                    </label>
                    <input
                      id="create-video-url"
                      type="url"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      placeholder={t.step2.videoUrlPlaceholder}
                      className={inputClass}
                    />
                  </div>

                  {/* Evidence Links (2 columns matching Figma 263:327) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="create-github" className={labelClass}>
                        {t.step2.githubUrlLabel}
                        {optionalTag}
                      </label>
                      <input
                        id="create-github"
                        type="url"
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        placeholder={t.step2.githubUrlPlaceholder}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="create-figma" className={labelClass}>
                        {t.step2.figmaUrlLabel}
                        {optionalTag}
                      </label>
                      <input
                        id="create-figma"
                        type="url"
                        value={figmaUrl}
                        onChange={(e) => setFigmaUrl(e.target.value)}
                        placeholder={t.step2.figmaUrlPlaceholder}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Brief Project Description (Max 500 chars) */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2">
                      <label htmlFor="create-desc" className={labelClass}>
                        {t.step2.descriptionLabel}
                        {optionalTag}
                      </label>
                      <span className="text-[11.5px] sm:text-[12px] text-[var(--color-text-muted)] tabular-nums whitespace-nowrap shrink-0">
                        {description.length}/{MAX_FULL_DESC_CHARS}
                        <span className="hidden sm:inline">
                          {" "}
                          · {t.step2.descriptionMaxHint}
                        </span>
                      </span>
                    </div>
                    <textarea
                      id="create-desc"
                      rows={4}
                      maxLength={MAX_FULL_DESC_CHARS}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder={t.step2.descriptionPlaceholder}
                      className="mt-1.5 w-full rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-4 py-3 text-[14px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all resize-none"
                    />
                  </div>

                  {/* Tools & Technologies Used */}
                  <div>
                    <label htmlFor="create-tools" className={labelClass}>
                      {t.step2.toolsLabel}
                      {optionalTag}
                    </label>
                    <input
                      id="create-tools"
                      type="text"
                      value={toolsInput}
                      onChange={(e) => setToolsInput(e.target.value)}
                      placeholder={t.step2.toolsPlaceholder}
                      className={inputClass}
                    />
                    <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                      {t.step2.toolsHint}
                    </p>
                  </div>

                  {/* Step 2 Navigation (Responsive mobile stacking) */}
                  <div className="pt-3 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-5 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] font-medium text-[var(--color-secondary)] hover:border-black/40 transition-colors cursor-pointer"
                    >
                      <span>←</span>
                      <span>{t.step2.backButton}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextFromStep2}
                      className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] py-2.5 px-6 rounded-[10px] bg-[var(--color-secondary)] text-[14px] sm:text-[15px] font-medium text-white text-center hover:bg-black/85 transition-colors cursor-pointer"
                    >
                      {t.step2.nextButton}
                    </button>
                  </div>
                </div>
              )}

              {/* ==================== STEP 3: TEAMMATE & FUNDING PLAN ==================== */}
              {step === 3 && (
                <div key="step-3" className="space-y-6 animate-fade-in-slide">
                  <div>
                    <h2 className="text-[19px] sm:text-[21px] font-medium text-[var(--color-secondary)]">
                      {t.step3.heading}
                    </h2>
                    <p className="mt-0.5 text-[13px] font-normal text-[var(--color-text-muted)]">
                      {t.step3.subtitle}
                    </p>
                  </div>

                  {/* Stage Selector (Required in DB `projects.stage`) */}
                  <div>
                    <label className={labelClass}>
                      {t.step3.stageLabel}
                      <span className="text-[var(--color-status-error)]">
                        {" "}
                        *
                      </span>
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {STAGES.map((item) => {
                        const isSelected = stage === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setStage(item)}
                            className={`h-[38px] px-4 rounded-[10px] border text-[13.5px] font-medium transition-all cursor-pointer ${
                              isSelected
                                ? "border-[var(--color-action)] bg-[var(--color-action)]/10 text-[var(--color-action)]"
                                : "border-[var(--color-border-subtle)] bg-white text-[var(--color-text-muted)] hover:border-black/35"
                            }`}
                          >
                            {t.step3.stages[item]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sprint Plan / Milestones (Prominent near top of Step 3) */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <label className={labelClass}>
                          {locale === "TH"
                            ? "แผนการพัฒนา (Sprint Plan)"
                            : "Sprint Plan & Milestones"}
                          {optionalTag}
                        </label>
                        <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
                          {locale === "TH"
                            ? "แบ่งเป้าหมายเป็นรอบ Sprint เพื่อให้ผู้สนับสนุนเห็นแผนการดำเนินงานและติดตามความคืบหน้าได้ชัดเจน"
                            : "Break your project into clear sprints so supporters can follow milestones and funding usage."}
                        </p>
                      </div>
                      <span className="text-[12px] font-medium text-[var(--color-text-muted)] tabular-nums shrink-0">
                        {sprints.length} {locale === "TH" ? "รอบ" : "sprints"}
                      </span>
                    </div>

                    {/* Existing Sprints List */}
                    {sprints.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {sprints.map((spr, idx) => (
                          <div
                            key={spr.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-[12px] border border-[var(--color-border-subtle)] bg-[#fafbfd] px-4 py-3 animate-fade-in-slide"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center justify-center rounded-[5px] bg-[var(--color-action)]/10 px-2 py-0.5 text-[11px] font-medium text-[var(--color-action)]">
                                  #{idx + 1}
                                </span>
                                <p className="text-[14px] font-medium text-[var(--color-secondary)] truncate">
                                  {spr.title}
                                </p>
                                {spr.targetDate && (
                                  <span className="text-[12px] text-[var(--color-text-muted)] tabular-nums">
                                    · {spr.targetDate}
                                  </span>
                                )}
                                {spr.budgetThb && (
                                  <span className="text-[12px] font-medium text-[var(--color-secondary)] tabular-nums">
                                    · ฿{spr.budgetThb.toLocaleString()}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
                                {spr.deliverable}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setSprints((prev) =>
                                  prev.filter((item) => item.id !== spr.id)
                                )
                              }
                              aria-label="Remove sprint"
                              className="self-end sm:self-center flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--color-text-muted)] hover:bg-black/5 hover:text-[var(--color-status-error)] transition-colors cursor-pointer shrink-0"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add Sprint Input Row */}
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      <input
                        type="text"
                        value={sprintTitleDraft}
                        onChange={(e) => {
                          setSprintTitleDraft(e.target.value);
                          if (sprintError) setSprintError(null);
                        }}
                        placeholder={
                          locale === "TH"
                            ? "ชื่อ Sprint (เช่น Sprint 2: User Testing)"
                            : "Sprint name (e.g. Sprint 2: User Testing)"
                        }
                        className="sm:col-span-4 h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[13.5px] focus:outline-none focus:border-[var(--color-action)]"
                      />
                      <input
                        type="text"
                        value={sprintDeliverableDraft}
                        onChange={(e) =>
                          setSprintDeliverableDraft(e.target.value)
                        }
                        placeholder={
                          locale === "TH"
                            ? "เป้าหมาย / สิ่งที่จะส่งมอบ"
                            : "Deliverable / Goal"
                        }
                        className="sm:col-span-4 h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[13.5px] focus:outline-none focus:border-[var(--color-action)]"
                      />
                      <input
                        type="date"
                        value={sprintDateDraft}
                        onChange={(e) => setSprintDateDraft(e.target.value)}
                        aria-label="Sprint target date"
                        className="sm:col-span-2 h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3 text-[13px] focus:outline-none focus:border-[var(--color-action)]"
                      />
                      <button
                        type="button"
                        onClick={handleAddSprint}
                        className="sm:col-span-2 h-[42px] px-4 rounded-[10px] bg-black/[0.07] border border-black/10 text-[13.5px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.12] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        + {locale === "TH" ? "เพิ่ม Sprint" : "Add Sprint"}
                      </button>
                    </div>

                    {sprintError && (
                      <p
                        role="alert"
                        className="mt-2 text-[12.5px] font-medium text-[var(--color-status-error)] animate-fade-in-slide"
                      >
                        {sprintError}
                      </p>
                    )}
                  </div>

                  {/* Funding Goal & Deadline */}
                  <div className="pt-5 border-t border-[var(--color-border-subtle)]/70 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="create-funding" className={labelClass}>
                        {t.step3.fundingGoalLabel}
                      </label>
                      <input
                        id="create-funding"
                        type="number"
                        min={0}
                        step={100}
                        value={fundingGoal}
                        onChange={(e) => setFundingGoal(e.target.value)}
                        placeholder={t.step3.fundingGoalPlaceholder}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="create-deadline" className={labelClass}>
                        {t.step3.fundingDeadlineLabel}
                        {Number(fundingGoal) > 0 && (
                          <span className="text-[var(--color-status-error)]">
                            {" "}
                            *
                          </span>
                        )}
                      </label>
                      <input
                        id="create-deadline"
                        type="date"
                        value={fundingDeadline}
                        onChange={(e) => setFundingDeadline(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Teammates: Owner -> Added/Approved Teammates -> Invite Input Row (Max 5 total) */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label className={labelClass}>
                        {t.step3.teammatesLabel}
                      </label>
                      <span
                        className={`text-[12px] font-medium tabular-nums ${
                          isTeamFull
                            ? "text-[var(--color-action)]"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        {totalTeamMembers}/{MAX_TEAM_MEMBERS}{" "}
                        {locale === "TH" ? "คน" : "members"}
                      </span>
                    </div>

                    {/* Team Name Input (shown so teams can name their squad when adding teammates) */}
                    <div className="mt-2.5">
                      <label
                        htmlFor="create-team-name"
                        className="block text-[13px] font-medium text-[var(--color-secondary)]"
                      >
                        {locale === "TH" ? "ชื่อทีม" : "Team Name"}
                        {teammates.length > 0 ? (
                          <span className="ml-1.5 text-[11.5px] font-normal text-[var(--color-action)]">
                            {locale === "TH"
                              ? "(แนะนำเมื่อมีสมาชิกทีม)"
                              : "(Recommended for teams)"}
                          </span>
                        ) : (
                          optionalTag
                        )}
                      </label>
                      <input
                        id="create-team-name"
                        type="text"
                        maxLength={60}
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder={
                          locale === "TH"
                            ? "เช่น Team Seedlings, KMUTT AI Lab"
                            : "e.g. Team Seedlings, KMUTT AI Lab"
                        }
                        className="mt-1.5 w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[14px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all"
                      />
                    </div>

                    <div className="mt-3 space-y-2">
                      {/* Row 1: Locked Project Creator / Owner */}
                      <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--color-action)]/25 bg-[var(--color-action)]/[0.04] px-4 py-2.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={profile.avatarUrl}
                            alt={profile.displayName}
                            className="h-8 w-8 rounded-full object-cover shrink-0 border border-white shadow-xs"
                          />
                          <div className="min-w-0">
                            <p className="text-[14px] font-medium text-[var(--color-secondary)] truncate">
                              {profile.displayName}
                            </p>
                            <p className="text-[12px] text-[var(--color-text-muted)] truncate">
                              {profile.sso.universityEmail}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-[6px] bg-[var(--color-action)]/12 px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--color-action)] shrink-0">
                          {locale === "TH"
                            ? "เจ้าของโปรเจกต์ (Owner)"
                            : "Project Owner"}
                        </span>
                      </div>

                      {/* Row 2+: Added Teammates (Approved & Pending) directly under Owner */}
                      {teammates.map((tm) => {
                        const isApproved = tm.status === "approved";
                        return (
                          <div
                            key={tm.email}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--color-border-subtle)] bg-white px-4 py-2.5 text-[13.5px] animate-fade-in-slide"
                          >
                            <div className="min-w-0">
                              <p className="text-[14px] font-medium text-[var(--color-secondary)] truncate">
                                {tm.name ?? tm.email}
                                <span className="ml-1.5 font-normal text-[12.5px] text-[var(--color-text-muted)]">
                                  · {tm.position}
                                </span>
                              </p>
                              {tm.name && (
                                <p className="text-[12px] text-[var(--color-text-muted)] truncate">
                                  {tm.email}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {isApproved ? (
                                <span className="inline-flex items-center gap-1 rounded-[6px] bg-[var(--color-status-success)]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#008a00]">
                                  <span>✓</span>
                                  <span>
                                    {locale === "TH"
                                      ? "ยืนยันเข้าร่วมแล้ว"
                                      : "Approved"}
                                  </span>
                                </span>
                              ) : (
                                <span className="rounded-[6px] bg-[var(--color-status-pending)]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#b86b00]">
                                  {locale === "TH"
                                    ? "รอการยืนยันทางอีเมล"
                                    : "Pending Email Approval"}
                                </span>
                              )}

                              <button
                                type="button"
                                onClick={() =>
                                  setTeammates((prev) =>
                                    prev.filter(
                                      (item) => item.email !== tm.email
                                    )
                                  )
                                }
                                aria-label="Remove teammate"
                                className="flex h-6 w-6 items-center justify-center rounded text-[var(--color-text-muted)] hover:bg-black/5 hover:text-[var(--color-status-error)] cursor-pointer"
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom Row: Invite Input Bar (Responsive + disabled when 5/5) */}
                    <div className="mt-3 flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="email"
                        value={teammateEmail}
                        disabled={isTeamFull}
                        onChange={(e) => {
                          setTeammateEmail(e.target.value);
                          if (teammateError) setTeammateError(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddTeammate();
                          }
                        }}
                        placeholder={
                          isTeamFull
                            ? locale === "TH"
                              ? "ครบจำนวนสมาชิกสูงสุด 5 คนแล้ว"
                              : "Team limit reached (5/5 members)"
                            : t.step3.teammateEmailPlaceholder
                        }
                        className="w-full sm:flex-1 h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[14px] focus:outline-none focus:border-[var(--color-action)] disabled:bg-[#f4f5f7] disabled:cursor-not-allowed"
                      />
                      <input
                        type="text"
                        value={teammatePosition}
                        disabled={isTeamFull}
                        onChange={(e) => setTeammatePosition(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddTeammate();
                          }
                        }}
                        placeholder={t.step3.teammateRolePlaceholder}
                        className="w-full sm:w-[210px] h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[14px] focus:outline-none focus:border-[var(--color-action)] disabled:bg-[#f4f5f7] disabled:cursor-not-allowed"
                      />
                      <button
                        type="button"
                        onClick={handleAddTeammate}
                        disabled={isTeamFull}
                        className="w-full sm:w-auto h-[42px] px-5 rounded-[10px] bg-black/[0.07] border border-black/10 text-[14px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.12] transition-colors cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        + {t.step3.addTeammateButton}
                      </button>
                    </div>

                    {teammateError && (
                      <p
                        role="alert"
                        className="mt-2 text-[12.5px] font-medium text-[var(--color-status-error)] animate-fade-in-slide"
                      >
                        {teammateError}
                      </p>
                    )}

                    <p className="mt-2 text-[12px] text-[var(--color-text-muted)]">
                      {locale === "TH"
                        ? "ระบบจะส่งอีเมลคำเชิญให้สมาชิกที่เพิ่มไว้กดยืนยัน (Approve) เมื่อคุณเผยแพร่ผลงาน"
                        : "An approval email will be sent to each invited teammate when you publish."}
                    </p>
                  </div>

                  {/* Step 3 Navigation (Responsive mobile stacking) */}
                  <div className="pt-3 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-5 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] font-medium text-[var(--color-secondary)] hover:border-black/40 transition-colors cursor-pointer"
                    >
                      <span>←</span>
                      <span>{t.step3.backButton}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextFromStep3}
                      className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] py-2.5 px-6 rounded-[10px] bg-[var(--color-secondary)] text-[14px] sm:text-[15px] font-medium text-white text-center hover:bg-black/85 transition-colors cursor-pointer"
                    >
                      {t.step3.nextButton}
                    </button>
                  </div>
                </div>
              )}

              {/* ==================== STEP 4: VERIFY & SUBMIT ==================== */}
              {step === 4 && (
                <div key="step-4" className="space-y-6 animate-fade-in-slide">
                  <div>
                    <h2 className="text-[20px] sm:text-[22px] font-medium text-[var(--color-secondary)]">
                      {t.step4.heading}
                    </h2>
                    <p className="mt-1 text-[13.5px] text-[var(--color-text-muted)]">
                      {t.step4.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Live Project Preview Card */}
                    <div className="lg:col-span-7 rounded-[20px] border border-[var(--color-border-subtle)] overflow-hidden bg-white shadow-xs">
                      <div className="aspect-[16/9] bg-[#f1f2f4] relative overflow-hidden">
                        {bannerImage ? (
                          <img
                            src={bannerImage.dataUrl}
                            alt={title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-[13px] text-[var(--color-text-muted)]">
                            {t.step4.noCoverFallback}
                          </div>
                        )}
                        <span
                          className="absolute top-3 left-3 rounded-full px-3 py-1 text-[11.5px] font-medium text-white shadow-xs"
                          style={{
                            backgroundColor: getCategoryColor(category),
                          }}
                        >
                          {t.categories[category]}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="text-[19px] font-medium text-[var(--color-secondary)] leading-snug">
                          {title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] text-[var(--color-text-muted)] leading-relaxed">
                          {tagline}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--color-text-muted)]">
                          <span>{profile.displayName}</span>
                          <span>·</span>
                          <span>{faculty}</span>
                          <span>·</span>
                          <span>{academicYear}</span>
                          <span>·</span>
                          <span>{t.step3.stages[stage]}</span>
                        </div>
                      </div>
                    </div>

                    {/* Readiness Checklist */}
                    <div className="lg:col-span-5 rounded-[20px] border border-[var(--color-border-subtle)] bg-[#fafbfd] p-5 space-y-3.5">
                      <h3 className="text-[15px] font-medium text-[var(--color-secondary)]">
                        {t.step4.checklistTitle}
                      </h3>
                      {[
                        {
                          done: Boolean(title.trim() && tagline.trim()),
                          label: t.step4.checklistItems.basicInfo,
                        },
                        {
                          done: media.length > 0,
                          label: `${t.step4.checklistItems.mediaUploaded} (${media.length}/10)`,
                        },
                        {
                          done: Boolean(bannerImage),
                          label: t.step4.checklistItems.coverSelected,
                        },
                        {
                          done: sprints.length > 0,
                          label:
                            locale === "TH"
                              ? `วางแผน Sprint Plan แล้ว (${sprints.length} รอบ)`
                              : `Sprint Plan configured (${sprints.length} sprints)`,
                        },
                        {
                          done: isVerifiedStudent,
                          label: t.step4.checklistItems.verifiedCreator,
                        },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="flex items-start gap-2.5 text-[13px]"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              row.done
                                ? "bg-[var(--color-status-success)]/15 text-[#008a00]"
                                : "bg-black/8 text-[var(--color-text-muted)]"
                            }`}
                          >
                            {row.done ? "✓" : "•"}
                          </span>
                          <span className="text-[var(--color-secondary)]/85 leading-snug">
                            {row.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 4 Navigation (Responsive mobile stacking) */}
                  <div className="pt-3 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-5 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] font-medium text-[var(--color-secondary)] hover:border-black/40 transition-colors cursor-pointer"
                    >
                      <span>←</span>
                      <span>{t.step4.backButton}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePublish}
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] py-2.5 px-8 rounded-[10px] bg-[var(--color-action)] text-[15px] font-medium text-white hover:bg-[var(--color-action-hover)] active:scale-[0.99] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isSubmitting
                        ? t.step4.submittingButton
                        : isEditMode
                          ? locale === "TH"
                            ? "บันทึกการแก้ไข"
                            : "Save Changes"
                          : t.step4.submitButton}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
