import { createEditToken, setEditCookie } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import { hashPassword } from "@/lib/password";
import {
  isValidEmail,
  isValidHandle,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  normalizeHandleInput,
} from "@/lib/validation";
import type { MongoClient } from "mongodb";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: true, message: "Invalid JSON body", result: null },
        { status: 400 }
      );
    }

    const payload = body as Record<string, unknown>;
    const handle =
      typeof payload.handle === "string" ? normalizeHandleInput(payload.handle) : "";

    if (!isValidHandle(handle)) {
      return NextResponse.json(
        {
          success: false,
          error: true,
          message:
            "Please provide a valid handle (3-30 characters: letters, numbers, ., _, -).",
          result: null,
        },
        { status: 400 }
      );
    }

    const email =
      typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          success: false,
          error: true,
          message: "Please provide a valid email address.",
          result: null,
        },
        { status: 400 }
      );
    }

    if (
      typeof payload.password !== "string" ||
      payload.password.length < MIN_PASSWORD_LENGTH ||
      payload.password.length > MAX_PASSWORD_LENGTH
    ) {
      return NextResponse.json(
        {
          success: false,
          error: true,
          message: `Password must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters.`,
          result: null,
        },
        { status: 400 }
      );
    }

    const client: MongoClient = await clientPromise;
    const collection = client.db("linktree").collection("links");

    const existing = await collection.findOne<{ handle?: string; email?: string }>(
      { $or: [{ handle }, { email }] },
      { projection: { handle: 1, email: 1 } }
    );
    if (existing) {
      const message =
        existing.handle === handle
          ? "This Linktree handle already exists!"
          : "An account with this email already exists.";
      return NextResponse.json(
        { success: false, error: true, message, result: null },
        { status: 409 }
      );
    }

    const { salt, hash } = hashPassword(payload.password);
    const { token, tokenHash } = createEditToken();

    const result = await collection.insertOne({
      handle,
      email,
      passwordSalt: salt,
      passwordHash: hash,
      links: [],
      editTokenHash: tokenHash,
      createdAt: new Date(),
    });

    const response = NextResponse.json(
      {
        success: true,
        error: false,
        message: "Your handle has been reserved!",
        handle,
        email,
        result,
      },
      { status: 201 }
    );
    setEditCookie(response, handle, token);
    return response;
  } catch (err) {
    if (
      err !== null &&
      typeof err === "object" &&
      "code" in err &&
      err.code === 11000
    ) {
      return NextResponse.json(
        {
          success: false,
          error: true,
          message: "An account with this handle or email already exists.",
          result: null,
        },
        { status: 409 }
      );
    }
    console.error("POST /api/add error:", err);
    return NextResponse.json(
      {
        success: false,
        error: true,
        message: "Failed to save Linktree. Check MongoDB connection.",
        result: null,
      },
      { status: 500 }
    );
  }
}
