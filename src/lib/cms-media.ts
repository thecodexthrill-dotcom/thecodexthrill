export const DEFAULT_CMS_BANNER_IMAGE = "/brand/thecodexthrill-banner.jpg";
export const APPROVED_SUPABASE_STORAGE_HOST = "isgoypmebtoipfvtaflg.supabase.co";

export interface ResolvedMediaUrl {
  url: string;
  isUnoptimized: boolean;
  isSupabaseStorage: boolean;
  isValid: boolean;
}

/**
 * Validates and normalizes CMS image and media URLs.
 * - Validates protocol and structure.
 * - Optimizes approved Supabase Storage images via Next.js remotePatterns.
 * - Gracefully falls back to DEFAULT_CMS_BANNER_IMAGE for invalid, empty, or dangerous URLs.
 * - Marks unconfigured third-party remote URLs as `isUnoptimized: true` to prevent Next.js image crashes.
 */
export function resolveSafeMediaUrl(
  rawUrl: string | null | undefined,
  fallbackUrl: string = DEFAULT_CMS_BANNER_IMAGE,
): ResolvedMediaUrl {
  if (!rawUrl || typeof rawUrl !== "string") {
    return {
      url: fallbackUrl,
      isUnoptimized: false,
      isSupabaseStorage: false,
      isValid: false,
    };
  }

  const trimmed = rawUrl.trim();
  if (trimmed.length === 0) {
    return {
      url: fallbackUrl,
      isUnoptimized: false,
      isSupabaseStorage: false,
      isValid: false,
    };
  }

  // Local relative paths starting with "/"
  if (trimmed.startsWith("/")) {
    return {
      url: trimmed,
      isUnoptimized: false,
      isSupabaseStorage: false,
      isValid: true,
    };
  }

  try {
    const parsed = new URL(trimmed);

    // Only allow http: and https: protocols (reject javascript:, data:, file:, etc.)
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return {
        url: fallbackUrl,
        isUnoptimized: false,
        isSupabaseStorage: false,
        isValid: false,
      };
    }

    // Approved Supabase Storage host (or dynamic project host)
    const isApprovedHost =
      parsed.hostname === APPROVED_SUPABASE_STORAGE_HOST ||
      (parsed.hostname.endsWith(".supabase.co") &&
        parsed.pathname.startsWith("/storage/v1/object/public/"));

    if (isApprovedHost) {
      return {
        url: trimmed,
        isUnoptimized: false,
        isSupabaseStorage: true,
        isValid: true,
      };
    }

    // Unconfigured third-party remote host: mark unoptimized to prevent Next.js runtime crashes
    return {
      url: trimmed,
      isUnoptimized: true,
      isSupabaseStorage: false,
      isValid: true,
    };
  } catch {
    return {
      url: fallbackUrl,
      isUnoptimized: false,
      isSupabaseStorage: false,
      isValid: false,
    };
  }
}

