import {
  apiRequest,
  invalidateApiCache,
  USE_MOCK_DATA,
} from "@/lib/api-client";
import {
  PUBLIC_PROJECTS_MOCK,
  type PublicProjectCatalogItemDto,
} from "@/mocks/user/projects-public.mock";
import type {
  CreatedProjectDto,
  CreateProjectRequestDto,
  ProjectCommentDto,
  ProjectProgressUpdateDto,
} from "@/types/user/project-create";

const ACCESS_TOKEN_STORAGE_KEY = "seeds_access_token";
const MOCK_PROJECTS_STORAGE_KEY = "seeds_mock_created_projects_v1";
const MOCK_PUBLIC_LIKES_KEY = "seeds_mock_public_likes_v1";
const MOCK_PUBLIC_COMMENTS_KEY = "seeds_mock_public_comments_v1";
const PROJECT_CACHE_TTL_MS = 60_000;

function readPublicLikeMap(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(MOCK_PUBLIC_LIKES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, boolean>)
      : {};
  } catch {
    return {};
  }
}

function writePublicLikeMap(map: Record<string, boolean>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MOCK_PUBLIC_LIKES_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

function readPublicCommentsMap(): Record<string, ProjectCommentDto[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(MOCK_PUBLIC_COMMENTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, ProjectCommentDto[]>)
      : {};
  } catch {
    return {};
  }
}

function writePublicCommentsMap(map: Record<string, ProjectCommentDto[]>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MOCK_PUBLIC_COMMENTS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

function applyPublicLikeState<T extends CreatedProjectDto>(item: T): T {
  let result = item;

  const likeMap = readPublicLikeMap();
  if (item.slug in likeMap) {
    const liked = Boolean(likeMap[item.slug]);
    const baseLikes = item.likesCount ?? 0;
    const wasLiked = Boolean(item.isLikedByMe);
    const delta = liked === wasLiked ? 0 : liked ? 1 : -1;
    result = {
      ...result,
      isLikedByMe: liked,
      likesCount: Math.max(0, baseLikes + delta),
    };
  }

  const commentsMap = readPublicCommentsMap();
  if (item.slug in commentsMap) {
    const savedComments = commentsMap[item.slug];
    result = {
      ...result,
      comments: savedComments,
      commentsCount: savedComments.length,
    };
  }

  return result;
}

interface CachedProjectEntry {
  data: CreatedProjectDto | null;
  expiresAt: number;
}

const projectSlugCache = new Map<string, CachedProjectEntry>();

function invalidateProjectSlugCache(slug?: string) {
  if (slug) {
    projectSlugCache.delete(slug);
  } else {
    projectSlugCache.clear();
  }
}

function getStoredAccessToken(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

function generateSlug(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u0E00-\u0E7F\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 48);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "student-project"}-${suffix}`;
}

function readMockProjects(): CreatedProjectDto[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MOCK_PROJECTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CreatedProjectDto[]) : [];
  } catch {
    return [];
  }
}

function writeMockProjects(projects: CreatedProjectDto[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      MOCK_PROJECTS_STORAGE_KEY,
      JSON.stringify(projects)
    );
  } catch {
    // If base64 images exceed localStorage quota, save a lightweight copy with only the cover image
    try {
      const compact = projects.map((p) => ({
        ...p,
        media: p.media.slice(0, 2),
      }));
      window.localStorage.setItem(
        MOCK_PROJECTS_STORAGE_KEY,
        JSON.stringify(compact)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
}

/**
 * Project Creation & Retrieval Service Layer (Jira PS-03 & PS-13).
 *
 * Expected NestJS endpoints:
 * - POST /projects                  (creates project + cover + links + funding round)
 * - GET  /projects/:slug            (fetches project detail, cached 30s)
 * - GET  /users/me/projects         (lists student's own projects, cached 30s)
 */
export const projectService = {
  async createProject(
    payload: CreateProjectRequestDto,
    creatorMeta: { creatorName: string; university: string }
  ): Promise<CreatedProjectDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const slug = generateSlug(payload.title);
      const created: CreatedProjectDto = {
        ...payload,
        publicId: `prj_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        slug,
        status: "pending_approval",
        creatorName: creatorMeta.creatorName,
        university: creatorMeta.university,
        createdAt: new Date().toISOString(),
        likesCount: 0,
        commentsCount: 0,
        progressUpdates: [],
      };
      const existing = readMockProjects();
      writeMockProjects([created, ...existing]);
      projectSlugCache.set(slug, {
        data: created,
        expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
      });
      return created;
    }

    const created = await apiRequest<CreatedProjectDto>("/projects", {
      method: "POST",
      accessToken: getStoredAccessToken(),
      body: JSON.stringify(payload),
    });

    invalidateApiCache("/projects");
    invalidateApiCache("/users/me");
    invalidateProjectSlugCache();
    return created;
  },

  async updateProject(
    publicId: string,
    payload: CreateProjectRequestDto
  ): Promise<CreatedProjectDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const existing = readMockProjects();
      let updatedProject: CreatedProjectDto | null = null;
      const next = existing.map((item) => {
        if (item.publicId !== publicId) return item;
        updatedProject = {
          ...item,
          ...payload,
          updatedAt: new Date().toISOString(),
        };
        return updatedProject;
      });
      if (!updatedProject) {
        throw new Error("Project not found");
      }
      writeMockProjects(next);
      const saved: CreatedProjectDto = updatedProject;
      projectSlugCache.set(saved.slug, {
        data: saved,
        expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
      });
      return saved;
    }

    const updated = await apiRequest<CreatedProjectDto>(
      `/projects/${publicId}`,
      {
        method: "PATCH",
        accessToken: getStoredAccessToken(),
        body: JSON.stringify(payload),
      }
    );

    invalidateApiCache("/projects");
    invalidateApiCache("/users/me");
    invalidateProjectSlugCache(updated.slug);
    return updated;
  },

  async addProjectProgressUpdate(
    slug: string,
    update: Omit<ProjectProgressUpdateDto, "id" | "createdAt">
  ): Promise<CreatedProjectDto | null> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      const existing = readMockProjects();
      let updatedProject: CreatedProjectDto | null = null;
      const newEntry: ProjectProgressUpdateDto = {
        ...update,
        id: `upd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      };
      const next = existing.map((item) => {
        if (item.slug !== slug) return item;
        const prevUpdates = item.progressUpdates ?? [];
        updatedProject = {
          ...item,
          progressUpdates: [newEntry, ...prevUpdates],
          updatedAt: new Date().toISOString(),
        };
        return updatedProject;
      });
      if (updatedProject) {
        writeMockProjects(next);
        projectSlugCache.set(slug, {
          data: updatedProject,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
      }
      return updatedProject;
    }

    const updated = await apiRequest<CreatedProjectDto>(
      `/projects/${slug}/updates`,
      {
        method: "POST",
        accessToken: getStoredAccessToken(),
        body: JSON.stringify(update),
      }
    );
    invalidateApiCache(`/projects/${slug}`);
    invalidateProjectSlugCache(slug);
    return updated;
  },

  async updateProjectProgressUpdate(
    slug: string,
    updateId: string,
    patch: Omit<ProjectProgressUpdateDto, "id" | "createdAt">
  ): Promise<CreatedProjectDto | null> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      const existing = readMockProjects();
      let updatedProject: CreatedProjectDto | null = null;
      const next = existing.map((item) => {
        if (item.slug !== slug) return item;
        const nextUpdates = (item.progressUpdates ?? []).map((upd) =>
          upd.id === updateId ? { ...upd, ...patch } : upd
        );
        updatedProject = {
          ...item,
          progressUpdates: nextUpdates,
          updatedAt: new Date().toISOString(),
        };
        return updatedProject;
      });
      if (updatedProject) {
        writeMockProjects(next);
        projectSlugCache.set(slug, {
          data: updatedProject,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
      }
      return updatedProject;
    }

    const updated = await apiRequest<CreatedProjectDto>(
      `/projects/${slug}/updates/${updateId}`,
      {
        method: "PATCH",
        accessToken: getStoredAccessToken(),
        body: JSON.stringify(patch),
      }
    );
    invalidateApiCache(`/projects/${slug}`);
    invalidateProjectSlugCache(slug);
    return updated;
  },

  async deleteProjectProgressUpdate(
    slug: string,
    updateId: string
  ): Promise<CreatedProjectDto | null> {
    if (USE_MOCK_DATA) {
      const existing = readMockProjects();
      let updatedProject: CreatedProjectDto | null = null;
      const next = existing.map((item) => {
        if (item.slug !== slug) return item;
        updatedProject = {
          ...item,
          progressUpdates: (item.progressUpdates ?? []).filter(
            (upd) => upd.id !== updateId
          ),
          updatedAt: new Date().toISOString(),
        };
        return updatedProject;
      });
      if (updatedProject) {
        writeMockProjects(next);
        projectSlugCache.set(slug, {
          data: updatedProject,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
      }
      return updatedProject;
    }

    const updated = await apiRequest<CreatedProjectDto>(
      `/projects/${slug}/updates/${updateId}`,
      {
        method: "DELETE",
        accessToken: getStoredAccessToken(),
      }
    );
    invalidateApiCache(`/projects/${slug}`);
    invalidateProjectSlugCache(slug);
    return updated;
  },

  async toggleProjectLike(slug: string): Promise<CreatedProjectDto | null> {
    if (USE_MOCK_DATA) {
      const existing = readMockProjects();
      let updatedProject: CreatedProjectDto | null = null;
      const next = existing.map((item) => {
        if (item.slug !== slug) return item;
        const nextLiked = !item.isLikedByMe;
        const currentLikes = item.likesCount ?? 0;
        updatedProject = {
          ...item,
          isLikedByMe: nextLiked,
          likesCount: Math.max(0, currentLikes + (nextLiked ? 1 : -1)),
        };
        return updatedProject;
      });
      if (updatedProject) {
        writeMockProjects(next);
        projectSlugCache.set(slug, {
          data: updatedProject,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
        return updatedProject;
      }

      // Fallback: toggle like on admin-approved public catalog projects
      const publicBase = PUBLIC_PROJECTS_MOCK.find((p) => p.slug === slug);
      if (publicBase) {
        const current = applyPublicLikeState(publicBase);
        const nextLiked = !current.isLikedByMe;
        const map = readPublicLikeMap();
        map[slug] = nextLiked;
        writePublicLikeMap(map);
        const toggled = applyPublicLikeState(publicBase);
        projectSlugCache.set(slug, {
          data: toggled,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
        return toggled;
      }
      return null;
    }

    const updated = await apiRequest<CreatedProjectDto>(
      `/projects/${slug}/like`,
      {
        method: "POST",
        accessToken: getStoredAccessToken(),
      }
    );
    invalidateApiCache(`/projects/${slug}`);
    invalidateProjectSlugCache(slug);
    return updated;
  },

  async addProjectComment(
    slug: string,
    payload: Omit<ProjectCommentDto, "id" | "createdAt">
  ): Promise<CreatedProjectDto | null> {
    if (USE_MOCK_DATA) {
      const existing = readMockProjects();
      let updatedProject: CreatedProjectDto | null = null;
      const newComment: ProjectCommentDto = {
        ...payload,
        id: `cmt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      };
      const next = existing.map((item) => {
        if (item.slug !== slug) return item;
        const nextComments = [newComment, ...(item.comments ?? [])];
        updatedProject = {
          ...item,
          comments: nextComments,
          commentsCount: nextComments.length,
        };
        return updatedProject;
      });
      if (updatedProject) {
        writeMockProjects(next);
        projectSlugCache.set(slug, {
          data: updatedProject,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
        return updatedProject;
      }

      // Fallback: persist comment on public catalog projects
      const publicBase = PUBLIC_PROJECTS_MOCK.find((p) => p.slug === slug);
      if (publicBase) {
        const current = applyPublicLikeState(publicBase);
        const nextComments = [newComment, ...(current.comments ?? [])];
        const map = readPublicCommentsMap();
        map[slug] = nextComments;
        writePublicCommentsMap(map);
        const nextPublic = applyPublicLikeState(publicBase);
        projectSlugCache.set(slug, {
          data: nextPublic,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
        return nextPublic;
      }
      return null;
    }

    const updated = await apiRequest<CreatedProjectDto>(
      `/projects/${slug}/comments`,
      {
        method: "POST",
        accessToken: getStoredAccessToken(),
        body: JSON.stringify(payload),
      }
    );
    invalidateApiCache(`/projects/${slug}`);
    invalidateProjectSlugCache(slug);
    return updated;
  },

  async updateProjectComment(
    slug: string,
    commentId: string,
    content: string
  ): Promise<CreatedProjectDto | null> {
    if (USE_MOCK_DATA) {
      const existing = readMockProjects();
      let updatedProject: CreatedProjectDto | null = null;
      const next = existing.map((item) => {
        if (item.slug !== slug) return item;
        const nextComments = (item.comments ?? []).map((c) =>
          c.id === commentId
            ? { ...c, content, updatedAt: new Date().toISOString() }
            : c
        );
        updatedProject = {
          ...item,
          comments: nextComments,
        };
        return updatedProject;
      });
      if (updatedProject) {
        writeMockProjects(next);
        projectSlugCache.set(slug, {
          data: updatedProject,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
        return updatedProject;
      }

      // Fallback: edit comment on public catalog projects
      const publicBase = PUBLIC_PROJECTS_MOCK.find((p) => p.slug === slug);
      if (publicBase) {
        const current = applyPublicLikeState(publicBase);
        const nextComments = (current.comments ?? []).map((c) =>
          c.id === commentId
            ? { ...c, content, updatedAt: new Date().toISOString() }
            : c
        );
        const map = readPublicCommentsMap();
        map[slug] = nextComments;
        writePublicCommentsMap(map);
        const nextPublic = applyPublicLikeState(publicBase);
        projectSlugCache.set(slug, {
          data: nextPublic,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
        return nextPublic;
      }
      return null;
    }

    const updated = await apiRequest<CreatedProjectDto>(
      `/projects/${slug}/comments/${commentId}`,
      {
        method: "PATCH",
        accessToken: getStoredAccessToken(),
        body: JSON.stringify({ content }),
      }
    );
    invalidateApiCache(`/projects/${slug}`);
    invalidateProjectSlugCache(slug);
    return updated;
  },

  async deleteProjectComment(
    slug: string,
    commentId: string
  ): Promise<CreatedProjectDto | null> {
    if (USE_MOCK_DATA) {
      const existing = readMockProjects();
      let updatedProject: CreatedProjectDto | null = null;
      const next = existing.map((item) => {
        if (item.slug !== slug) return item;
        const nextComments = (item.comments ?? []).filter(
          (c) => c.id !== commentId
        );
        updatedProject = {
          ...item,
          comments: nextComments,
          commentsCount: nextComments.length,
        };
        return updatedProject;
      });
      if (updatedProject) {
        writeMockProjects(next);
        projectSlugCache.set(slug, {
          data: updatedProject,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
        return updatedProject;
      }

      // Fallback: delete comment on public catalog projects
      const publicBase = PUBLIC_PROJECTS_MOCK.find((p) => p.slug === slug);
      if (publicBase) {
        const current = applyPublicLikeState(publicBase);
        const nextComments = (current.comments ?? []).filter(
          (c) => c.id !== commentId
        );
        const map = readPublicCommentsMap();
        map[slug] = nextComments;
        writePublicCommentsMap(map);
        const nextPublic = applyPublicLikeState(publicBase);
        projectSlugCache.set(slug, {
          data: nextPublic,
          expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
        });
        return nextPublic;
      }
      return null;
    }

    const updated = await apiRequest<CreatedProjectDto>(
      `/projects/${slug}/comments/${commentId}`,
      {
        method: "DELETE",
        accessToken: getStoredAccessToken(),
      }
    );
    invalidateApiCache(`/projects/${slug}`);
    invalidateProjectSlugCache(slug);
    return updated;
  },

  async getPublicProjects(): Promise<PublicProjectCatalogItemDto[]> {
    if (USE_MOCK_DATA) {
      // Only admin-approved public catalog projects appear on Explore.
      // Locally created mock projects remain pending admin approval in Profile > My Projects.
      return PUBLIC_PROJECTS_MOCK.map((item) => applyPublicLikeState(item));
    }

    return apiRequest<PublicProjectCatalogItemDto[]>("/projects", {
      method: "GET",
      cacheTtlMs: 30_000,
    });
  },

  async getProjectBySlug(slug: string): Promise<CreatedProjectDto | null> {
    const cached = projectSlugCache.get(slug);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }

    if (USE_MOCK_DATA) {
      const list = readMockProjects();
      const localFound = list.find((item) => item.slug === slug);
      const publicFound = PUBLIC_PROJECTS_MOCK.find(
        (item) => item.slug === slug
      );
      const found = localFound ?? (publicFound ? applyPublicLikeState(publicFound) : null);
      projectSlugCache.set(slug, {
        data: found,
        expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
      });
      return found;
    }

    const fetched = await apiRequest<CreatedProjectDto>(`/projects/${slug}`, {
      method: "GET",
      cacheTtlMs: 30_000,
    });
    projectSlugCache.set(slug, {
      data: fetched,
      expiresAt: Date.now() + PROJECT_CACHE_TTL_MS,
    });
    return fetched;
  },

  getMockProjectById(publicId: string): CreatedProjectDto | null {
    return readMockProjects().find((item) => item.publicId === publicId) ?? null;
  },

  getMyMockProjects(): CreatedProjectDto[] {
    return readMockProjects();
  },

  deleteMockProject(publicId: string): CreatedProjectDto[] {
    const next = readMockProjects().filter((p) => p.publicId !== publicId);
    writeMockProjects(next);
    invalidateProjectSlugCache();
    return next;
  },
};
