"use client";

import { useState } from "react";
import type { SupportedLocale } from "@/types/shared";
import type { ProjectCommentDto } from "@/types/user/project-create";

interface ProjectCommentsSectionProps {
  comments: ProjectCommentDto[];
  currentUserId: string;
  currentUserName: string;
  locale: SupportedLocale;
  isLoggedIn?: boolean;
  onRequireAuth?: () => void;
  onAddComment: (content: string) => Promise<void>;
  onUpdateComment: (commentId: string, content: string) => Promise<void>;
  onDeleteComment: (commentId: string) => Promise<void>;
}

/**
 * Interactive project comments section.
 * Enforces strict authorship ownership: users (including the project owner)
 * can ONLY edit or delete their own comments, never another user's comment.
 * Guests can read all comments; attempting to write triggers `onRequireAuth`.
 */
export function ProjectCommentsSection({
  comments,
  currentUserId,
  currentUserName,
  locale,
  isLoggedIn = true,
  onRequireAuth,
  onAddComment,
  onUpdateComment,
  onDeleteComment,
}: ProjectCommentsSectionProps) {
  const [commentDraft, setCommentDraft] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState("");
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const handleSubmit = async () => {
    if (!isLoggedIn) {
      onRequireAuth?.();
      return;
    }
    const trimmed = commentDraft.trim();
    if (!trimmed || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onAddComment(trimmed);
      setCommentDraft("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveEdit = async (commentId: string) => {
    const trimmed = editDraft.trim();
    if (!trimmed || isSavingEdit) return;
    setIsSavingEdit(true);
    try {
      await onUpdateComment(commentId, trimmed);
      setEditingCommentId(null);
      setEditDraft("");
    } finally {
      setIsSavingEdit(false);
    }
  };

  return (
    <section
      id="project-comments"
      className="pt-5 border-t border-[var(--color-border-subtle)]/70 space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[17px] font-medium text-[var(--color-secondary)]">
          {locale === "TH"
            ? `ความคิดเห็น (${comments.length})`
            : `Comments (${comments.length})`}
        </h2>
      </div>

      {/* Comment Composer */}
      <div
        className="flex flex-col sm:flex-row gap-2.5"
        onClick={() => {
          if (!isLoggedIn) onRequireAuth?.();
        }}
      >
        <input
          type="text"
          value={commentDraft}
          readOnly={!isLoggedIn}
          onChange={(e) => {
            if (!isLoggedIn) {
              onRequireAuth?.();
              return;
            }
            setCommentDraft(e.target.value);
          }}
          onFocus={(e) => {
            if (!isLoggedIn) {
              e.currentTarget.blur();
              onRequireAuth?.();
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder={
            !isLoggedIn
              ? locale === "TH"
                ? "เข้าสู่ระบบเพื่อแสดงความคิดเห็น..."
                : "Log in to post a comment..."
              : locale === "TH"
                ? "แสดงความคิดเห็นหรือให้กำลังใจทีมพัฒนา..."
                : "Write a comment or ask the team a question..."
          }
          className="w-full sm:flex-1 h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[14px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all"
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoggedIn && (!commentDraft.trim() || isSubmitting)}
          className="w-full sm:w-auto h-[42px] px-5 rounded-[10px] bg-black/[0.07] border border-black/10 text-[13.5px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.12] transition-colors cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
        >
          {locale === "TH" ? "ส่งความคิดเห็น" : "Post Comment"}
        </button>
      </div>

      {/* Comment List */}
      {comments.length === 0 ? (
        <div className="rounded-[14px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] px-5 py-7 text-center text-[13.5px] text-[var(--color-text-muted)]">
          {locale === "TH"
            ? "ยังไม่มีความคิดเห็น เป็นคนแรกที่คอมเมนต์โปรเจกต์นี้"
            : "No comments yet. Be the first to share feedback."}
        </div>
      ) : (
        <div className="space-y-2.5">
          {comments.map((cmt) => {
            // Strict own-comment check: guests and project owners CANNOT edit or delete another user's comment
            const isOwnComment =
              isLoggedIn &&
              (cmt.authorId
                ? cmt.authorId === currentUserId
                : cmt.authorName === currentUserName);
            const isEditing = editingCommentId === cmt.id;

            return (
              <div
                key={cmt.id}
                className="rounded-[14px] border border-[var(--color-border-subtle)] bg-white px-4 py-3.5 space-y-2 animate-fade-in-slide"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-[12.5px] min-w-0">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {cmt.authorName}
                    </span>
                    <span className="text-[var(--color-text-muted)]">
                      · {new Date(cmt.createdAt).toLocaleDateString()}
                    </span>
                    {cmt.updatedAt && (
                      <span className="text-[11.5px] text-[var(--color-text-muted)] italic">
                        ({locale === "TH" ? "แก้ไขแล้ว" : "edited"})
                      </span>
                    )}
                  </div>

                  {/* Edit & Delete strictly restricted to the comment author */}
                  {isOwnComment && !isEditing && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCommentId(cmt.id);
                          setEditDraft(cmt.content);
                        }}
                        className="inline-flex items-center h-[26px] rounded-[6px] border border-[var(--color-border-subtle)] bg-white px-2 text-[11.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 hover:bg-neutral-50 transition-colors cursor-pointer"
                      >
                        {locale === "TH" ? "แก้ไข" : "Edit"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteComment(cmt.id)}
                        className="inline-flex items-center h-[26px] rounded-[6px] border border-[var(--color-status-error)]/25 bg-white px-2 text-[11.5px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/10 transition-colors cursor-pointer"
                      >
                        {locale === "TH" ? "ลบ" : "Delete"}
                      </button>
                    </div>
                  )}
                </div>

                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={editDraft}
                      onChange={(e) => setEditDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleSaveEdit(cmt.id);
                        } else if (e.key === "Escape") {
                          setEditingCommentId(null);
                          setEditDraft("");
                        }
                      }}
                      className="w-full h-[38px] rounded-[8px] border border-[var(--color-action)] bg-white px-3 text-[13.5px] text-[var(--color-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-action)]/15"
                    />
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCommentId(null);
                          setEditDraft("");
                        }}
                        className="h-[30px] px-3 rounded-[7px] border border-[var(--color-border-subtle)] bg-white text-[12px] font-medium text-[var(--color-secondary)] hover:border-black/35 cursor-pointer"
                      >
                        {locale === "TH" ? "ยกเลิก" : "Cancel"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(cmt.id)}
                        disabled={!editDraft.trim() || isSavingEdit}
                        className="h-[30px] px-3 rounded-[7px] bg-[var(--color-action)] text-[12px] font-medium text-white hover:bg-[var(--color-action-hover)] cursor-pointer disabled:opacity-50"
                      >
                        {locale === "TH" ? "บันทึก" : "Save"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-[14px] text-black/80 leading-relaxed whitespace-pre-line">
                    {cmt.content}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
