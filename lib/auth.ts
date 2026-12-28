import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import type { NextResponse } from "next/server";
import { getEditCookieName } from "@/lib/validation";

const EDIT_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
const EDIT_COOKIE_PATH = "/api";

export function createEditToken() {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  return { token, tokenHash };
}

export function verifyEditToken(token: string, storedHashHex: string): boolean {
  const submittedHash = createHash("sha256").update(token).digest();
  const storedHash = Buffer.from(storedHashHex, "hex");
  return (
    storedHash.length === submittedHash.length &&
    timingSafeEqual(storedHash, submittedHash)
  );
}

export function setEditCookie(
  response: NextResponse,
  handle: string,
  token: string
) {
  response.cookies.set({
    name: getEditCookieName(handle),
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: EDIT_COOKIE_PATH,
    maxAge: EDIT_COOKIE_MAX_AGE_SECONDS,
  });
}

export function clearEditCookie(response: NextResponse, handle: string) {
  response.cookies.set({
    name: getEditCookieName(handle),
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: EDIT_COOKIE_PATH,
    maxAge: 0,
  });
}
