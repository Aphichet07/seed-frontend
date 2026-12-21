import type { NestApiResponse } from "@/types/shared";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://seeds-backend.onrender.com";

export const USE_MOCK_DATA =
  (process.env.NEXT_PUBLIC_USE_MOCK_DATA ?? "true").toLowerCase() !== "false";

export class ApiClientError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

interface RequestOptions extends RequestInit {
  accessToken?: string;
  /** Optional in-memory TTL cache duration in ms for GET requests (e.g. 30_000) */
  cacheTtlMs?: number;
}

interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

const memoryGetCache = new Map<string, CacheEntry>();

/** Clear cached GET responses (optionally filtered by endpoint prefix). */
export function invalidateApiCache(prefix?: string) {
  if (!prefix) {
    memoryGetCache.clear();
    return;
  }
  for (const key of memoryGetCache.keys()) {
    if (key.includes(prefix)) {
      memoryGetCache.delete(key);
    }
  }
}

/**
 * Lightweight typed HTTP client configured for a NestJS REST backend.
 * Supports optional in-memory TTL caching for GET requests (`cacheTtlMs`).
 * Swap NEXT_PUBLIC_USE_MOCK_DATA=false and point NEXT_PUBLIC_API_BASE_URL
 * to your NestJS server to switch from mock data to live endpoints.
 */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { accessToken, cacheTtlMs, headers, ...fetchOptions } = options;

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const method = (fetchOptions.method ?? "GET").toUpperCase();
  const cacheKey = `${method}:${normalizedEndpoint}:${accessToken ?? "anon"}`;

  if (method === "GET" && cacheTtlMs && cacheTtlMs > 0) {
    const cached = memoryGetCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data as T;
    }
  }

  const response = await fetch(`${API_BASE_URL}${normalizedEndpoint}`, {
    ...fetchOptions,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...headers,
    },
  });

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    let errorDetails: unknown;

    try {
      const payload = await response.json();
      errorMessage = payload?.message ?? errorMessage;
      errorDetails = payload;
    } catch {
      // Non-JSON error body
    }

    throw new ApiClientError(response.status, errorMessage, errorDetails);
  }

  const json = (await response.json()) as NestApiResponse<T> | T;

  const result =
    json &&
    typeof json === "object" &&
    "data" in json &&
    "statusCode" in json
      ? (json as NestApiResponse<T>).data
      : (json as T);

  if (method === "GET" && cacheTtlMs && cacheTtlMs > 0) {
    memoryGetCache.set(cacheKey, {
      data: result,
      expiresAt: Date.now() + cacheTtlMs,
    });
  }

  return result;
}
