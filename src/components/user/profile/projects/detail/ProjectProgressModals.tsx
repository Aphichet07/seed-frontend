"use client";

import { createPortal } from "react-dom";
import type { RefObject } from "react";
import { formatFileSize } from "@/lib/image-resize";
import type { SupportedLocale } from "@/types/shared";
import type {
  CreatedProjectDto,
  ProjectMediaItemDto,
  ProjectProgressUpdateDto,
} from "@/types/user/project-create";

interface ProgressComposerModalProps {
  open: boolean;
  project: CreatedProjectDto;
  locale: SupportedLocale;
  isEditing: boolean;
  maxPhotos: number;
  sprintId: string;
  title: string;
  summary: string;
  images: ProjectMediaItemDto[];
  isProcessingPhotos: boolean;
  isSubmitting: boolean;
  error: string | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onSprintChange: (value: string) => void;
  onTitleChange: (value: string) => void;
  onSummaryChange: (value: string) => void;
  onUploadPhotos: (files: FileList | null) => void;
  onRemovePhoto: (id: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export function ProgressComposerModal({
  open,
  project,
  locale,
  isEditing,
  maxPhotos,
  sprintId,
  title,
  summary,
  images,
  isProcessingPhotos,
  isSubmitting,
  error,
  fileInputRef,
  onSprintChange,
  onTitleChange,
  onSummaryChange,
  onUploadPhotos,
  onRemovePhoto,
  onClose,
  onSubmit,
}: ProgressComposerModalProps) {
  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Update Project Progress"
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/45 backdrop-blur-[3px] p-3 sm:p-4"
    >
      <div className="my-auto w-full max-w-[580px] max-h-[92dvh] overflow-y-auto rounded-[22px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-6 shadow-2xl space-y-4 animate-fade-in-slide">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[18px] sm:text-[20px] font-medium text-[var(--color-secondary)]">
              {isEditing
                ? locale === "TH"
                  ? "แก้ไขความคืบหน้าโปรเจกต์"
                  : "Edit Progress Update"
                : locale === "TH"
                  ? "โพสต์ความคืบหน้าโปรเจกต์"
                  : "Post Progress Update"}
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
              {project.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--color-text-muted)] hover:bg-black/5 hover:text-black cursor-pointer"
          >
            ×
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-[10px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/8 px-3.5 py-2.5 text-[13px] font-medium text-[var(--color-status-error)]"
          >
            {error}
          </div>
        )}

        {project.sprints && project.sprints.length > 0 && (
          <div>
            <label className="block text-[13.5px] font-medium text-[var(--color-secondary)]">
              {locale === "TH" ? "เชื่อมโยงกับ Sprint" : "Linked Sprint"}
            </label>
            <select
              value={sprintId}
              onChange={(e) => onSprintChange(e.target.value)}
              className="mt-1.5 w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[14px] text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-action)]"
            >
              <option value="">
                {locale === "TH" ? "อัปเดตทั่วไป" : "General Update"}
              </option>
              {project.sprints.map((spr) => (
                <option key={spr.id} value={spr.id}>
                  {spr.title}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-[13.5px] font-medium text-[var(--color-secondary)]">
            {locale === "TH" ? "หัวข้อการอัปเดต" : "Update Title"}
            <span className="text-[var(--color-status-error)]"> *</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder={
              locale === "TH"
                ? "เช่น ทดสอบ Prototype รอบแรกเสร็จแล้ว"
                : "e.g. Completed first prototype test with 15 users"
            }
            className="mt-1.5 w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[14px] text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-action)]"
          />
        </div>

        <div>
          <label className="block text-[13.5px] font-medium text-[var(--color-secondary)]">
            {locale === "TH" ? "รายละเอียดความคืบหน้า" : "Progress Summary"}
            <span className="text-[var(--color-status-error)]"> *</span>
          </label>
          <textarea
            rows={3}
            value={summary}
            onChange={(e) => onSummaryChange(e.target.value)}
            placeholder={
              locale === "TH"
                ? "เล่าสิ่งที่ทำสำเร็จ ปัญหาที่แก้ได้ และก้าวต่อไป..."
                : "Share what you built, key learnings, and next steps..."
            }
            className="mt-1.5 w-full rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 py-2.5 text-[14px] text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-action)] resize-none"
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label className="block text-[13.5px] font-medium text-[var(--color-secondary)]">
              {locale === "TH" ? "รูปภาพความคืบหน้า" : "Progress Photos"}
              <span className="text-[var(--color-status-error)]"> *</span>
            </label>
            <span className="text-[12px] text-[var(--color-text-muted)] tabular-nums">
              {images.length}/{maxPhotos}
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            multiple
            onChange={(e) => {
              onUploadPhotos(e.target.files);
              e.target.value = "";
            }}
            className="hidden"
          />

          <div className="mt-2 grid grid-cols-3 gap-2.5">
            {images.map((img) => (
              <div
                key={img.id}
                className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-[var(--color-border-subtle)] bg-[#f4f5f7] group"
              >
                <img
                  src={img.dataUrl}
                  alt={img.fileName}
                  className="h-full w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => onRemovePhoto(img.id)}
                  aria-label="Remove photo"
                  className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-[6px] bg-black/65 text-white text-[12px] hover:bg-[var(--color-status-error)] transition-colors cursor-pointer"
                >
                  ×
                </button>
                <span className="absolute bottom-1 left-1 rounded-[4px] bg-black/55 px-1.5 py-0.5 text-[10px] text-white tabular-nums">
                  {formatFileSize(img.resizedSizeBytes)}
                </span>
              </div>
            ))}

            {images.length < maxPhotos && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessingPhotos}
                className="aspect-[4/3] flex flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-black/25 bg-[#f5f6f8] hover:border-[var(--color-action)] hover:bg-[var(--color-action)]/[0.04] transition-colors cursor-pointer text-[12px] font-medium text-[var(--color-text-muted)]"
              >
                <span className="text-[18px] leading-none text-[var(--color-secondary)]">
                  +
                </span>
                <span className="mt-1">
                  {isProcessingPhotos
                    ? locale === "TH"
                      ? "กำลังย่อรูป..."
                      : "Processing..."
                    : locale === "TH"
                      ? "เพิ่มรูป"
                      : "Add Photo"}
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="pt-2 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-[40px] px-4 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[13.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors cursor-pointer"
          >
            {locale === "TH" ? "ยกเลิก" : "Cancel"}
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting || isProcessingPhotos}
            className="h-[40px] px-5 rounded-[10px] bg-[var(--color-action)] text-[13.5px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer disabled:opacity-60"
          >
            {isSubmitting
              ? locale === "TH"
                ? "กำลังบันทึก..."
                : "Saving..."
              : isEditing
                ? locale === "TH"
                  ? "บันทึกการแก้ไข"
                  : "Save Changes"
                : locale === "TH"
                  ? "โพสต์ความคืบหน้า"
                  : "Post Update"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

interface ProgressDetailModalProps {
  update: ProjectProgressUpdateDto | null;
  activePhotoIdx: number;
  onSelectPhoto: (idx: number) => void;
  onClose: () => void;
}

export function ProgressDetailModal({
  update,
  activePhotoIdx,
  onSelectPhoto,
  onClose,
}: ProgressDetailModalProps) {
  if (!update || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={update.title}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/55 backdrop-blur-[4px] p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-[780px] max-h-[92dvh] overflow-y-auto rounded-[22px] border border-[var(--color-border-subtle)] bg-white shadow-2xl animate-fade-in-slide"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)]/70 bg-white/95 backdrop-blur-md px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            {update.sprintTitle && (
              <span className="rounded-[5px] bg-[var(--color-action)]/10 px-2 py-0.5 text-[11.5px] font-medium text-[var(--color-action)] shrink-0">
                {update.sprintTitle}
              </span>
            )}
            <span className="text-[12.5px] text-[var(--color-text-muted)] truncate">
              {update.authorName} ·{" "}
              {new Date(update.createdAt).toLocaleDateString()}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close progress detail"
            className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--color-text-muted)] hover:bg-black/5 hover:text-black transition-colors cursor-pointer shrink-0"
          >
            ×
          </button>
        </div>

        {update.images.length > 0 && (
          <div className="bg-neutral-100">
            <div className="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
              <img
                src={
                  update.images[activePhotoIdx]?.dataUrl ??
                  update.images[0].dataUrl
                }
                alt={update.title}
                className="h-full w-full object-contain bg-neutral-950/95"
              />
            </div>

            {update.images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-[var(--color-border-subtle)]/70 bg-white px-5 py-3">
                {update.images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => onSelectPhoto(idx)}
                    className={`h-[52px] w-[76px] shrink-0 overflow-hidden rounded-[8px] border-2 transition-all cursor-pointer ${
                      activePhotoIdx === idx
                        ? "border-[var(--color-action)]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.dataUrl}
                      alt={img.fileName}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="p-5 sm:p-6 space-y-2.5">
          <h2 className="text-[19px] sm:text-[22px] font-medium text-[var(--color-secondary)] leading-snug">
            {update.title}
          </h2>
          <p className="text-[14px] sm:text-[14.5px] text-black/80 leading-relaxed whitespace-pre-line">
            {update.summary}
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}

interface ConfirmDeleteModalProps {
  open: boolean;
  title: string;
  description: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDeleteModal({
  open,
  title,
  description,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/45 backdrop-blur-[3px] p-3 sm:p-4"
    >
      <div className="my-auto w-full max-w-[420px] max-h-[92dvh] overflow-y-auto rounded-[20px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-6 shadow-2xl space-y-4 animate-fade-in-slide">
        <div>
          <h2 className="text-[18px] font-medium text-[var(--color-secondary)]">
            {title}
          </h2>
          <p className="mt-1.5 text-[13.5px] text-[var(--color-text-muted)] leading-relaxed">
            {description}
          </p>
        </div>
        <div className="pt-1 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="h-[38px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-[38px] px-4 rounded-[9px] bg-[var(--color-status-error)] text-[13.5px] font-medium text-white hover:opacity-90 transition-opacity cursor-pointer"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
