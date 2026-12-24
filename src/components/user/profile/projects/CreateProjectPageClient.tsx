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

const ROLE_SUGGESTIONS_BY_CATEGORY: Record<CreatorDisciplineId, string[]> = {
  "science-tech": [
    "Frontend Developer",
    "Backend Developer",
    "Full-Stack Developer",
    "Mobile Developer",
    "AI / ML Engineer",
    "Data Scientist",
    "Hardware / IoT Engineer",
    "Robotics Engineer",
    "Embedded Systems Engineer",
    "DevOps / Cloud Engineer",
    "QA / Test Engineer",
    "UI/UX Designer",
    "System Architect",
  ],
  "art-design": [
    "UI/UX Designer",
    "Graphic Designer",
    "Illustrator",
    "Product Designer",
    "Industrial Designer",
    "Brand Designer",
    "3D Artist",
    "Motion Designer",
    "Visual Designer",
    "Creative Director",
    "Art Director",
    "Print / Packaging Designer",
  ],
  "film-animation": [
    "Director",
    "Producer",
    "Screenwriter",
    "Cinematographer",
    "Video Editor",
    "Colorist",
    "2D Animator",
    "3D Animator",
    "Character Designer",
    "Storyboard Artist",
    "VFX Artist",
    "Sound Designer",
    "Music Composer",
  ],
  "game-development": [
    "Game Designer",
    "Gameplay Programmer",
    "Unity Developer",
    "Unreal Developer",
    "3D Modeler",
    "2D Game Artist",
    "Pixel Artist",
    "Level Designer",
    "Narrative Designer",
    "Technical Artist",
    "Game Audio / SFX",
    "Game QA Tester",
  ],
};

const SHARED_TEAM_ROLES: string[] = [
  "Project Manager",
  "Product Manager",
  "Researcher",
  "Business Analyst",
  "Marketing & PR",
  "Content Writer",
  "Presenter / Pitcher",
  "Finance & Operations",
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
  const [isFundingEnabled, setIsFundingEnabled] = useState(false);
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
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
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
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const scrollToField = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      if ("focus" in el && typeof el.focus === "function") {
        (el as HTMLElement).focus({ preventScroll: true });
      }
    }
  };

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
    setIsFundingEnabled(
      existing.isFundingEnabled ?? Boolean(existing.fundingGoalThb)
    );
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
    const parsedBudget = isFundingEnabled ? Number(sprintBudgetDraft) : 0;
    const newSprint: ProjectSprintDto = {
      id: `spr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: trimmedTitle,
      targetDate: sprintDateDraft,
      deliverable:
        trimmedDeliverable ||
        (locale === "TH" ? "ส่งมอบความคืบหน้าตามแผน" : "Milestone deliverable"),
      budgetThb:
        isFundingEnabled && Number.isFinite(parsedBudget) && parsedBudget > 0
          ? parsedBudget
          : null,
      status: "planned",
    };
    const nextSprints = [...sprints, newSprint];
    setSprints(nextSprints);
    if (isFundingEnabled) {
      const nextTotal = nextSprints.reduce(
        (sum, item) => sum + (item.budgetThb ?? 0),
        0
      );
      if (nextTotal > 0) {
        setFundingGoal(String(nextTotal));
        clearFieldError("fundingGoal");
      }
    }
    setSprintTitleDraft("");
    setSprintDateDraft("");
    setSprintDeliverableDraft("");
    setSprintBudgetDraft("");
  };

  const totalSprintBudget = sprints.reduce(
    (sum, item) => sum + (item.budgetThb ?? 0),
    0
  );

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

  // Step 1 -> Step 2 validation (Inline per-field errors + auto-scroll to first invalid field)
  const handleNextFromStep1 = () => {
    setStepError(null);
    const errors: Record<string, string> = {};
    let firstInvalidId: string | null = null;

    if (!bannerImage) {
      errors.banner =
        locale === "TH"
          ? "กรุณาอัปโหลดภาพแบนเนอร์ของผลงาน"
          : "Please upload a banner image for your project.";
      firstInvalidId ??= "field-banner";
    }
    if (!title.trim()) {
      errors.title = t.step1.errors.titleRequired;
      firstInvalidId ??= "create-title";
    }
    if (!tagline.trim()) {
      errors.tagline = t.step1.errors.shortDescRequired;
      firstInvalidId ??= "create-tagline";
    } else if (tagline.trim().length > MAX_SHORT_DESC_CHARS) {
      errors.tagline = t.step1.errors.shortDescTooLong;
      firstInvalidId ??= "create-tagline";
    }
    if (!category) {
      errors.category = t.step1.errors.categoryRequired;
      firstInvalidId ??= "field-category";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (firstInvalidId) scrollToField(firstInvalidId);
      return;
    }

    setFieldErrors({});
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Step 2 -> Step 3 validation (Brief Project Description is now REQUIRED)
  const handleNextFromStep2 = () => {
    setStepError(null);
    const errors: Record<string, string> = {};
    let firstInvalidId: string | null = null;

    if (!isValidOptionalUrl(videoUrl)) {
      errors.videoUrl = t.step2.errors.invalidUrl;
      firstInvalidId ??= "create-video-url";
    }
    if (!isValidOptionalUrl(githubUrl)) {
      errors.githubUrl = t.step2.errors.invalidUrl;
      firstInvalidId ??= "create-github";
    }
    if (!isValidOptionalUrl(figmaUrl)) {
      errors.figmaUrl = t.step2.errors.invalidUrl;
      firstInvalidId ??= "create-figma";
    }
    if (!description.trim()) {
      errors.description =
        locale === "TH"
          ? "กรุณากรอกรายละเอียดผลงานโดยย่อ"
          : "Please enter a brief project description.";
      firstInvalidId ??= "create-desc";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (firstInvalidId) scrollToField(firstInvalidId);
      return;
    }

    setFieldErrors({});
    setStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalTeamMembers = 1 + teammates.length;
  const isTeamFull = totalTeamMembers >= MAX_TEAM_MEMBERS;

  // Build deduplicated role list prioritizing current project's category, then live-sort by user input
  const filteredSortedRoles = (() => {
    const orderedUnique: string[] = [];
    const seen = new Set<string>();
    const addRole = (r: string) => {
      const key = r.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        orderedUnique.push(r);
      }
    };
    ROLE_SUGGESTIONS_BY_CATEGORY[category].forEach(addRole);
    SHARED_TEAM_ROLES.forEach(addRole);
    CATEGORIES.forEach((cat) => {
      if (cat !== category) {
        ROLE_SUGGESTIONS_BY_CATEGORY[cat].forEach(addRole);
      }
    });

    const q = teammatePosition.trim().toLowerCase();
    if (!q) return orderedUnique;

    return orderedUnique
      .filter((r) => r.toLowerCase().includes(q))
      .sort((a, b) => {
        const aLower = a.toLowerCase();
        const bLower = b.toLowerCase();
        const aStarts = aLower.startsWith(q) ? 0 : 1;
        const bStarts = bLower.startsWith(q) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
        const aIdx = aLower.indexOf(q);
        const bIdx = bLower.indexOf(q);
        if (aIdx !== bIdx) return aIdx - bIdx;
        return aLower.localeCompare(bLower);
      });
  })();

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

  // Step 3 -> Step 4 validation (Inline errors when Micro-Funding is enabled)
  const handleNextFromStep3 = () => {
    setStepError(null);
    const errors: Record<string, string> = {};
    let firstInvalidId: string | null = null;

    if (isFundingEnabled) {
      const parsedGoal = Number(fundingGoal);
      if (!fundingGoal.trim() || !Number.isFinite(parsedGoal) || parsedGoal <= 0) {
        errors.fundingGoal =
          locale === "TH"
            ? "กรุณาระบุเป้าหมายการระดมทุนที่มากกว่า 0 บาท"
            : "Please enter a target funding goal greater than 0 THB.";
        firstInvalidId ??= "create-funding";
      }
      if (!fundingDeadline) {
        errors.fundingDeadline =
          locale === "TH"
            ? "กรุณาระบุวันสิ้นสุดแคมเปญเมื่อเปิดรับการระดมทุน"
            : "Please select a campaign end date when funding is enabled.";
        firstInvalidId ??= "create-deadline";
      } else {
        const todayStr = new Date().toISOString().split("T")[0];
        if (fundingDeadline <= todayStr) {
          errors.fundingDeadline =
            locale === "TH"
              ? "วันสิ้นสุดแคมเปญต้องเป็นวันในอนาคต"
              : "Campaign end date must be a future date.";
          firstInvalidId ??= "create-deadline";
        }
      }
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (firstInvalidId) scrollToField(firstInvalidId);
      return;
    }

    setFieldErrors({});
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
      isFundingEnabled,
      fundingGoalThb:
        isFundingEnabled && Number.isFinite(parsedFunding) && parsedFunding > 0
          ? parsedFunding
          : null,
      fundingDeadline: isFundingEnabled ? fundingDeadline : "",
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

                  {/* Banner Dropzone (Required * + Fixed Height + Inline Error) */}
                  <div id="field-banner">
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
                        clearFieldError("banner");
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
                          className="h-full w-full object-contain bg-[#f4f5f7] transition-transform duration-500 group-hover:scale-[1.01]"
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

                    {(mediaError || fieldErrors.banner) && (
                      <p
                        role="alert"
                        className="mt-2 text-[12px] font-normal text-[var(--color-status-error)] animate-fade-in-slide"
                      >
                        {mediaError ?? fieldErrors.banner}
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
                      onChange={(e) => {
                        setTitle(e.target.value);
                        clearFieldError("title");
                      }}
                      placeholder={t.step1.projectNamePlaceholder}
                      className={`${inputClass} ${
                        fieldErrors.title
                          ? "border-[var(--color-status-error)] focus:border-[var(--color-status-error)]"
                          : ""
                      }`}
                    />
                    {fieldErrors.title && (
                      <p
                        role="alert"
                        className="mt-1.5 text-[12px] font-normal text-[var(--color-status-error)] animate-fade-in-slide"
                      >
                        {fieldErrors.title}
                      </p>
                    )}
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
                            ? "font-normal text-[var(--color-status-error)]"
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
                      onChange={(e) => {
                        setTagline(e.target.value);
                        clearFieldError("tagline");
                      }}
                      placeholder={t.step1.shortDescPlaceholder}
                      className={`${inputClass} ${
                        fieldErrors.tagline
                          ? "border-[var(--color-status-error)] focus:border-[var(--color-status-error)]"
                          : ""
                      }`}
                    />
                    {fieldErrors.tagline && (
                      <p
                        role="alert"
                        className="mt-1.5 text-[12px] font-normal text-[var(--color-status-error)] animate-fade-in-slide"
                      >
                        {fieldErrors.tagline}
                      </p>
                    )}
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
                          className="h-full w-full object-contain bg-[#f4f5f7]"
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
                                <div className="h-[70px] w-full overflow-hidden bg-[#f4f5f7] relative">
                                  <img
                                    src={item.dataUrl}
                                    alt={item.fileName}
                                    className="h-full w-full object-contain pointer-events-none"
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
                      onChange={(e) => {
                        setVideoUrl(e.target.value);
                        clearFieldError("videoUrl");
                      }}
                      placeholder={t.step2.videoUrlPlaceholder}
                      className={`${inputClass} ${
                        fieldErrors.videoUrl
                          ? "border-[var(--color-status-error)]"
                          : ""
                      }`}
                    />
                    {fieldErrors.videoUrl && (
                      <p
                        role="alert"
                        className="mt-1.5 text-[12px] font-normal text-[var(--color-status-error)]"
                      >
                        {fieldErrors.videoUrl}
                      </p>
                    )}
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
                        onChange={(e) => {
                          setGithubUrl(e.target.value);
                          clearFieldError("githubUrl");
                        }}
                        placeholder={t.step2.githubUrlPlaceholder}
                        className={`${inputClass} ${
                          fieldErrors.githubUrl
                            ? "border-[var(--color-status-error)]"
                            : ""
                        }`}
                      />
                      {fieldErrors.githubUrl && (
                        <p
                          role="alert"
                          className="mt-1.5 text-[12px] font-normal text-[var(--color-status-error)]"
                        >
                          {fieldErrors.githubUrl}
                        </p>
                      )}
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
                        onChange={(e) => {
                          setFigmaUrl(e.target.value);
                          clearFieldError("figmaUrl");
                        }}
                        placeholder={t.step2.figmaUrlPlaceholder}
                        className={`${inputClass} ${
                          fieldErrors.figmaUrl
                            ? "border-[var(--color-status-error)]"
                            : ""
                        }`}
                      />
                      {fieldErrors.figmaUrl && (
                        <p
                          role="alert"
                          className="mt-1.5 text-[12px] font-normal text-[var(--color-status-error)]"
                        >
                          {fieldErrors.figmaUrl}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Brief Project Description * (REQUIRED, Max 500 chars) */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2">
                      <label htmlFor="create-desc" className={labelClass}>
                        {t.step2.descriptionLabel}
                        <span className="text-[var(--color-status-error)]">
                          {" "}
                          *
                        </span>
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
                      onChange={(e) => {
                        setDescription(e.target.value);
                        clearFieldError("description");
                      }}
                      placeholder={t.step2.descriptionPlaceholder}
                      className={`mt-1.5 w-full rounded-[10px] border bg-white px-4 py-3 text-[14px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:ring-2 transition-all resize-none ${
                        fieldErrors.description
                          ? "border-[var(--color-status-error)] focus:border-[var(--color-status-error)] focus:ring-[var(--color-status-error)]/15"
                          : "border-[var(--color-border-subtle)] focus:border-[var(--color-action)] focus:ring-[var(--color-action)]/15"
                      }`}
                    />
                    {fieldErrors.description && (
                      <p
                        role="alert"
                        className="mt-1.5 text-[12px] font-normal text-[var(--color-status-error)] animate-fade-in-slide"
                      >
                        {fieldErrors.description}
                      </p>
                    )}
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

                  {/* Prominent Enable Micro-Funding Toggle Card */}
                  <div
                    className={`rounded-[16px] border-2 p-4 sm:p-5 transition-colors ${
                      isFundingEnabled
                        ? "border-[var(--color-action)] bg-[var(--color-action)]/[0.04]"
                        : "border-black/15 bg-[#f6f8fc]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] text-[16px] font-semibold transition-colors ${
                            isFundingEnabled
                              ? "bg-[var(--color-action)] text-white"
                              : "bg-black/[0.08] text-[var(--color-secondary)]"
                          }`}
                          aria-hidden="true"
                        >
                          ฿
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[15.5px] font-semibold text-[var(--color-secondary)]">
                              {locale === "TH"
                                ? "เปิดรับการระดมทุน (Enable Micro-Funding)"
                                : "Enable Micro-Funding"}
                            </p>
                            <span
                              className={`rounded-[6px] px-2 py-0.5 text-[11px] font-medium ${
                                isFundingEnabled
                                  ? "bg-[var(--color-action)]/15 text-[var(--color-action)]"
                                  : "bg-black/[0.07] text-[var(--color-text-muted)]"
                              }`}
                            >
                              {isFundingEnabled
                                ? locale === "TH"
                                  ? "เปิดระดมทุน"
                                  : "Funding Active"
                                : locale === "TH"
                                  ? "โหมด Showcase"
                                  : "Showcase Only"}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] text-[var(--color-text-muted)] leading-snug">
                            {isFundingEnabled
                              ? locale === "TH"
                                ? "เปิดแล้ว: กรอกงบประมาณในแต่ละ Sprint เพื่อรวมเป็นเป้าหมายทุนทั้งหมดสำหรับส่งแอดมินตรวจสอบ"
                                : "Enabled: Add a THB budget to each Sprint milestone to automatically sum your Target Funding Goal."
                              : locale === "TH"
                                ? "เปิดสวิตช์นี้หากต้องการขอรับทุนสนับสนุน (หากปิดไว้จะแสดงเป็นพอร์ตโฟลิโอ Showcase เท่านั้น)"
                                : "Turn on to accept micro-funding support. Leave off to publish as a Showcase-only portfolio project."}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={isFundingEnabled}
                        onClick={() => {
                          setIsFundingEnabled((prev) => {
                            const next = !prev;
                            if (next && totalSprintBudget > 0) {
                              setFundingGoal(String(totalSprintBudget));
                            }
                            return next;
                          });
                          clearFieldError("fundingGoal");
                          clearFieldError("fundingDeadline");
                        }}
                        className={`relative inline-flex h-[28px] w-[52px] shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                          isFundingEnabled
                            ? "bg-[var(--color-action)]"
                            : "bg-black/25"
                        }`}
                      >
                        <span
                          className={`inline-block h-[22px] w-[22px] transform rounded-full bg-white shadow-sm transition-transform ${
                            isFundingEnabled
                              ? "translate-x-[27px]"
                              : "translate-x-[3px]"
                          }`}
                        />
                      </button>
                    </div>

                    {isFundingEnabled && (
                      <div className="mt-4 pt-4 border-t border-[var(--color-action)]/20 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 animate-fade-in-slide">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <label
                              htmlFor="create-funding"
                              className={labelClass}
                            >
                              {t.step3.fundingGoalLabel}
                              <span className="text-[var(--color-status-error)]">
                                {" "}
                                *
                              </span>
                            </label>
                            {totalSprintBudget > 0 && (
                              <span className="text-[11.5px] font-medium text-[var(--color-action)] tabular-nums">
                                {locale === "TH"
                                  ? `รวมจาก Sprint: ฿${totalSprintBudget.toLocaleString()}`
                                  : `Sum of Sprints: ฿${totalSprintBudget.toLocaleString()}`}
                              </span>
                            )}
                          </div>
                          <input
                            id="create-funding"
                            type="number"
                            min={1}
                            step={100}
                            readOnly={totalSprintBudget > 0}
                            value={
                              totalSprintBudget > 0
                                ? String(totalSprintBudget)
                                : fundingGoal
                            }
                            onChange={(e) => {
                              setFundingGoal(e.target.value);
                              clearFieldError("fundingGoal");
                            }}
                            placeholder={t.step3.fundingGoalPlaceholder}
                            className={`${inputClass} ${
                              totalSprintBudget > 0
                                ? "bg-[#f3f6fc] text-[var(--color-action)] font-medium"
                                : ""
                            } ${
                              fieldErrors.fundingGoal
                                ? "border-[var(--color-status-error)]"
                                : ""
                            }`}
                          />
                          {fieldErrors.fundingGoal && (
                            <p
                              role="alert"
                              className="mt-1.5 text-[12px] font-normal text-[var(--color-status-error)]"
                            >
                              {fieldErrors.fundingGoal}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="create-deadline"
                            className={labelClass}
                          >
                            {t.step3.fundingDeadlineLabel}
                            <span className="text-[var(--color-status-error)]">
                              {" "}
                              *
                            </span>
                          </label>
                          <input
                            id="create-deadline"
                            type="date"
                            value={fundingDeadline}
                            onChange={(e) => {
                              setFundingDeadline(e.target.value);
                              clearFieldError("fundingDeadline");
                            }}
                            className={`${inputClass} ${
                              fieldErrors.fundingDeadline
                                ? "border-[var(--color-status-error)]"
                                : ""
                            }`}
                          />
                          {fieldErrors.fundingDeadline && (
                            <p
                              role="alert"
                              className="mt-1.5 text-[12px] font-normal text-[var(--color-status-error)]"
                            >
                              {fieldErrors.fundingDeadline}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Sprint Plan / Milestones (Shows Budget THB ONLY when Micro-Funding is ON) */}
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
                          {isFundingEnabled
                            ? locale === "TH"
                              ? "ระบุงบประมาณในแต่ละรอบ Sprint ยอดรวมทั้งหมดจะถูกคำนวณเป็นเป้าหมายการระดมทุนอัตโนมัติ"
                              : "Enter each milestone's THB budget—all sprints sum automatically into your Target Funding Goal."
                            : locale === "TH"
                              ? "แบ่งเป้าหมายเป็นรอบ Sprint เพื่อให้ผู้ชมเห็นแผนการดำเนินงานชัดเจน"
                              : "Break your project into clear sprints so visitors can follow your roadmap."}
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
                                {isFundingEnabled && spr.budgetThb && (
                                  <span className="text-[12px] font-medium text-[var(--color-action)] tabular-nums">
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
                              onClick={() => {
                                const nextSprints = sprints.filter(
                                  (item) => item.id !== spr.id
                                );
                                setSprints(nextSprints);
                                if (isFundingEnabled) {
                                  const nextTotal = nextSprints.reduce(
                                    (sum, item) => sum + (item.budgetThb ?? 0),
                                    0
                                  );
                                  setFundingGoal(
                                    nextTotal > 0 ? String(nextTotal) : ""
                                  );
                                }
                              }}
                              aria-label="Remove sprint"
                              className="self-end sm:self-center flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--color-text-muted)] hover:bg-black/5 hover:text-[var(--color-status-error)] transition-colors cursor-pointer shrink-0"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add Sprint Input Row (Budget THB input shown ONLY when isFundingEnabled) */}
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
                        className={`${
                          isFundingEnabled ? "sm:col-span-3" : "sm:col-span-4"
                        } h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[13.5px] focus:outline-none focus:border-[var(--color-action)]`}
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
                        className={`${
                          isFundingEnabled ? "sm:col-span-3" : "sm:col-span-4"
                        } h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[13.5px] focus:outline-none focus:border-[var(--color-action)]`}
                      />
                      {isFundingEnabled && (
                        <input
                          type="number"
                          min={0}
                          step={100}
                          value={sprintBudgetDraft}
                          onChange={(e) => setSprintBudgetDraft(e.target.value)}
                          placeholder={
                            locale === "TH" ? "งบประมาณ (฿)" : "Budget (THB)"
                          }
                          aria-label="Milestone budget in THB"
                          className="sm:col-span-2 h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3 text-[13.5px] tabular-nums focus:outline-none focus:border-[var(--color-action)]"
                        />
                      )}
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
                        className="mt-2 text-[12px] font-normal text-[var(--color-status-error)] animate-fade-in-slide"
                      >
                        {sprintError}
                      </p>
                    )}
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
                      {/* Searchable Role Dropdown (Category-aware + live sorted by user input) */}
                      <div className="relative w-full sm:w-[230px]">
                        <input
                          type="text"
                          value={teammatePosition}
                          disabled={isTeamFull}
                          onFocus={() => setRoleMenuOpen(true)}
                          onBlur={() => {
                            window.setTimeout(() => setRoleMenuOpen(false), 150);
                          }}
                          onChange={(e) => {
                            setTeammatePosition(e.target.value);
                            setRoleMenuOpen(true);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              setRoleMenuOpen(false);
                              handleAddTeammate();
                            } else if (e.key === "Escape") {
                              setRoleMenuOpen(false);
                            }
                          }}
                          placeholder={t.step3.teammateRolePlaceholder}
                          className="w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white pl-3.5 pr-8 text-[14px] focus:outline-none focus:border-[var(--color-action)] disabled:bg-[#f4f5f7] disabled:cursor-not-allowed"
                        />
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
                          className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/45 transition-transform duration-150 ${
                            roleMenuOpen ? "rotate-180" : ""
                          }`}
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>

                        {roleMenuOpen && !isTeamFull && (
                          <div
                            role="listbox"
                            aria-label="Teammate role suggestions"
                            className="absolute left-0 right-0 top-full mt-1.5 z-30 max-h-[240px] overflow-y-auto rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.18)] space-y-1 animate-fade-in-slide"
                          >
                            {filteredSortedRoles.length > 0 ? (
                              (() => {
                                const catRoles = filteredSortedRoles.filter(
                                  (r) =>
                                    ROLE_SUGGESTIONS_BY_CATEGORY[
                                      category
                                    ].includes(r)
                                );
                                const otherRoles = filteredSortedRoles.filter(
                                  (r) =>
                                    !ROLE_SUGGESTIONS_BY_CATEGORY[
                                      category
                                    ].includes(r)
                                );

                                return (
                                  <>
                                    {catRoles.length > 0 && (
                                      <div className="space-y-0.5">
                                        <div className="flex items-center gap-1.5 px-2.5 pt-1 pb-1 text-[11px] font-medium text-[var(--color-text-muted)]">
                                          <span
                                            className="h-2 w-2 rounded-full shrink-0"
                                            style={{
                                              backgroundColor:
                                                getCategoryColor(category),
                                            }}
                                          />
                                          <span className="truncate">
                                            {t.categories[category]}
                                          </span>
                                        </div>
                                        {catRoles.map((roleOption) => (
                                          <button
                                            key={roleOption}
                                            type="button"
                                            role="option"
                                            aria-selected={
                                              teammatePosition.toLowerCase() ===
                                              roleOption.toLowerCase()
                                            }
                                            onMouseDown={(e) => {
                                              e.preventDefault();
                                              setTeammatePosition(roleOption);
                                              setRoleMenuOpen(false);
                                            }}
                                            className="flex items-center justify-between w-full rounded-[8px] px-3 py-2 text-left text-[13px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.05] transition-colors cursor-pointer"
                                          >
                                            <span className="truncate">
                                              {roleOption}
                                            </span>
                                          </button>
                                        ))}
                                      </div>
                                    )}

                                    {otherRoles.length > 0 && (
                                      <div
                                        className={`space-y-0.5 ${
                                          catRoles.length > 0
                                            ? "pt-1.5 mt-1 border-t border-[var(--color-border-subtle)]/70"
                                            : ""
                                        }`}
                                      >
                                        <div className="px-2.5 pt-1 pb-1 text-[11px] font-medium text-[var(--color-text-muted)]">
                                          {locale === "TH"
                                            ? "ตำแหน่งอื่นๆ"
                                            : "Other Roles"}
                                        </div>
                                        {otherRoles.map((roleOption) => (
                                          <button
                                            key={roleOption}
                                            type="button"
                                            role="option"
                                            aria-selected={
                                              teammatePosition.toLowerCase() ===
                                              roleOption.toLowerCase()
                                            }
                                            onMouseDown={(e) => {
                                              e.preventDefault();
                                              setTeammatePosition(roleOption);
                                              setRoleMenuOpen(false);
                                            }}
                                            className="flex items-center justify-between w-full rounded-[8px] px-3 py-2 text-left text-[13px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.05] transition-colors cursor-pointer"
                                          >
                                            <span className="truncate">
                                              {roleOption}
                                            </span>
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                  </>
                                );
                              })()
                            ) : (
                              <div className="px-3 py-2 text-[12.5px] text-[var(--color-text-muted)]">
                                {locale === "TH"
                                  ? `ใช้ตำแหน่ง "${teammatePosition.trim()}"`
                                  : `Use custom role "${teammatePosition.trim()}"`}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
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
                        className="mt-2 text-[12px] font-normal text-[var(--color-status-error)] animate-fade-in-slide"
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

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left: Live Project Preview Card */}
                    <div className="lg:col-span-7 flex flex-col rounded-[20px] border border-[var(--color-border-subtle)] overflow-hidden bg-white shadow-xs">
                      <div className="aspect-[16/9] bg-[#f4f5f7] relative overflow-hidden border-b border-[var(--color-border-subtle)]/50">
                        {bannerImage ? (
                          <img
                            src={bannerImage.dataUrl}
                            alt={title}
                            className="h-full w-full object-contain bg-[#f4f5f7]"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-[13px] text-[var(--color-text-muted)]">
                            {t.step4.noCoverFallback}
                          </div>
                        )}
                        <span
                          className="absolute top-3 left-3 rounded-[6px] px-2.5 py-1 text-[11.5px] font-medium text-white shadow-xs"
                          style={{
                            backgroundColor: getCategoryColor(category),
                          }}
                        >
                          {t.categories[category]}
                        </span>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-[5px] bg-[#f2f4f8] px-2 py-0.5 text-[11.5px] font-medium text-black/70">
                              {t.step3.stages[stage]}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                isFundingEnabled
                                  ? "bg-[var(--color-action)]/10 text-[var(--color-action)]"
                                  : "bg-black/[0.06] text-[var(--color-text-muted)]"
                              }`}
                            >
                              {isFundingEnabled
                                ? locale === "TH"
                                  ? `เปิดระดมทุน ฿${Number(totalSprintBudget || fundingGoal || 0).toLocaleString()}`
                                  : `Funding ฿${Number(totalSprintBudget || fundingGoal || 0).toLocaleString()}`
                                : locale === "TH"
                                  ? "โหมด Showcase"
                                  : "Showcase Only"}
                            </span>
                          </div>

                          <h3 className="text-[20px] font-medium text-[var(--color-secondary)] leading-snug">
                            {title}
                          </h3>
                          <p className="text-[13.5px] text-[var(--color-text-muted)] leading-relaxed">
                            {tagline}
                          </p>
                          {description.trim() && (
                            <p className="text-[13px] text-black/70 leading-relaxed line-clamp-3 pt-1">
                              {description.trim()}
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[var(--color-border-subtle)]/60 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--color-text-muted)]">
                          <div className="flex items-center gap-2">
                            <img
                              src={profile.avatarUrl}
                              alt={profile.displayName}
                              className="h-6 w-6 rounded-full object-cover"
                            />
                            <span className="font-medium text-[var(--color-secondary)]">
                              {profile.displayName}
                            </span>
                            {teamName.trim() && <span>· {teamName.trim()}</span>}
                          </div>
                          <span>{faculty}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Equal-Height Stacked Project Summary + Submission Checklist */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      {/* Project Overview Summary */}
                      <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-3">
                        <h3 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
                          {locale === "TH" ? "สรุปข้อมูลโปรเจกต์" : "Project Summary"}
                        </h3>
                        <dl className="space-y-2 text-[13px]">
                          <div className="flex items-center justify-between gap-2">
                            <dt className="text-[var(--color-text-muted)]">
                              {locale === "TH" ? "ประเภท" : "Mode"}
                            </dt>
                            <dd className="font-medium text-[var(--color-secondary)]">
                              {isFundingEnabled
                                ? locale === "TH"
                                  ? "เปิดระดมทุน (Micro-Funding)"
                                  : "Micro-Funding"
                                : locale === "TH"
                                  ? "แสดงผลงาน (Showcase)"
                                  : "Showcase Only"}
                            </dd>
                          </div>
                          {isFundingEnabled && (
                            <>
                              <div className="flex items-center justify-between gap-2">
                                <dt className="text-[var(--color-text-muted)]">
                                  {locale === "TH" ? "เป้าหมายทุน" : "Funding Goal"}
                                </dt>
                                <dd className="font-medium text-[var(--color-action)] tabular-nums">
                                  ฿
                                  {Number(
                                    totalSprintBudget || fundingGoal || 0
                                  ).toLocaleString()}
                                </dd>
                              </div>
                              {fundingDeadline && (
                                <div className="flex items-center justify-between gap-2">
                                  <dt className="text-[var(--color-text-muted)]">
                                    {t.step3.fundingDeadlineLabel}
                                  </dt>
                                  <dd className="font-medium text-[var(--color-secondary)] tabular-nums">
                                    {fundingDeadline}
                                  </dd>
                                </div>
                              )}
                            </>
                          )}
                          <div className="flex items-center justify-between gap-2">
                            <dt className="text-[var(--color-text-muted)]">
                              {locale === "TH" ? "แผน Sprint" : "Sprint Plan"}
                            </dt>
                            <dd className="font-medium text-[var(--color-secondary)] tabular-nums">
                              {sprints.length}{" "}
                              {locale === "TH" ? "รอบ" : "sprints"}
                            </dd>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <dt className="text-[var(--color-text-muted)]">
                              {locale === "TH" ? "สมาชิกทีม" : "Team Size"}
                            </dt>
                            <dd className="font-medium text-[var(--color-secondary)] tabular-nums">
                              {totalTeamMembers}{" "}
                              {locale === "TH" ? "คน" : "members"}
                            </dd>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <dt className="text-[var(--color-text-muted)]">
                              {locale === "TH" ? "รูปแกลเลอรี" : "Gallery"}
                            </dt>
                            <dd className="font-medium text-[var(--color-secondary)] tabular-nums">
                              {media.length}/10
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* Readiness Checklist (Stretches cleanly to match left card bottom) */}
                      <div className="flex-1 rounded-[18px] border border-[var(--color-border-subtle)] bg-[#fafbfd] p-5 space-y-3">
                        <h3 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
                          {t.step4.checklistTitle}
                        </h3>
                        {[
                          {
                            done: Boolean(title.trim() && tagline.trim()),
                            label: t.step4.checklistItems.basicInfo,
                          },
                          {
                            done: Boolean(bannerImage),
                            label: t.step4.checklistItems.coverSelected,
                          },
                          {
                            done: media.length > 0,
                            label: `${t.step4.checklistItems.mediaUploaded} (${media.length}/10)`,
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
