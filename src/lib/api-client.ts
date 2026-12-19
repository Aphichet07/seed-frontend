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
}

/**
 * Lightweight typed HTTP client configured for a NestJS REST backend.
 * Swap NEXT_PUBLIC_USE_MOCK_DATA=false and point NEXT_PUBLIC_API_BASE_URL
 * to your NestJS server to switch from mock data to live endpoints.
 */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { accessToken, headers, ...fetchOptions } = options;

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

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

  if (
    json &&
    typeof json === "object" &&
    "data" in json &&
    "statusCode" in json
  ) {
    return (json as NestApiResponse<T>).data;
  }

  return json as T;
}
