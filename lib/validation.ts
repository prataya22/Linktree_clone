export const HANDLE_PATTERN = /^[a-z0-9._-]{3,30}$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 256;
export const MAX_LINKS = 20;
export const MAX_LINK_TITLE_LENGTH = 60;
export const MAX_LINK_URL_LENGTH = 2048;

export type AccountLink = {
  title: string;
  url: string;
};

export function sanitizeHandle(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^linktr\.ee\//, "")
    .replace(/^@/, "")
    .replace(/[^a-z0-9._-]/g, "");
}

export function normalizeHandleInput(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^linktr\.ee\//, "")
    .replace(/^@/, "");
}

export function isValidHandle(handle: string): boolean {
  return HANDLE_PATTERN.test(handle);
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email);
}

export function parseAccountLink(value: unknown): AccountLink | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const link = value as Record<string, unknown>;
  const title = typeof link.title === "string" ? link.title.trim() : "";
  const rawUrl = typeof link.url === "string" ? link.url.trim() : "";

  if (!title || title.length > MAX_LINK_TITLE_LENGTH || rawUrl.length > MAX_LINK_URL_LENGTH) {
    return null;
  }

  try {
    const parsedUrl = new URL(rawUrl);
    if (
      !["http:", "https:"].includes(parsedUrl.protocol) ||
      parsedUrl.username ||
      parsedUrl.password
    ) {
      return null;
    }
    return { title, url: parsedUrl.toString() };
  } catch {
    return null;
  }
}

export function isValidAccountLink(link: AccountLink): boolean {
  return parseAccountLink(link) !== null;
}

export function getEditCookieName(handle: string): string {
  return `linktree-edit-${handle}`;
}
