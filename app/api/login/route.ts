import { createEditToken, setEditCookie } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import { verifyPassword } from "@/lib/password";
import { MAX_PASSWORD_LENGTH, normalizeHandleInput } from "@/lib/validation";
import type { MongoClient } from "mongodb";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid login details." },
        { status: 400 }
      );
    }

    const payload = body as Record<string, unknown>;
    const identifier =
      typeof payload.identifier === "string"
        ? payload.identifier.trim().toLowerCase()
        : "";
    const password =
      typeof payload.password === "string" ? payload.password : "";

    if (
      identifier.length < 3 ||
      !password ||
      password.length > MAX_PASSWORD_LENGTH
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid username or email and password.",
        },
        { status: 400 }
      );
    }

    const handle = normalizeHandleInput(identifier);
    const client: MongoClient = await clientPromise;
    const collection = client.db("linktree").collection("links");
    const profile = await collection.findOne<{
      handle: string;
      passwordSalt?: string;
      passwordHash?: string;
    }>(
      { $or: [{ email: identifier }, { handle }] },
      { projection: { handle: 1, passwordSalt: 1, passwordHash: 1 } }
    );

    const passwordMatches =
      profile?.passwordHash &&
      profile.passwordSalt &&
      verifyPassword(password, profile.passwordSalt, profile.passwordHash);

    if (!profile || !passwordMatches) {
      return NextResponse.json(
        { success: false, message: "Invalid username/email or password." },
        { status: 401 }
      );
    }

    const { token, tokenHash } = createEditToken();
    const update = await collection.updateOne(
      { handle: profile.handle },
      { $set: { editTokenHash: tokenHash, updatedAt: new Date() } }
    );

    if (update.matchedCount !== 1) {
      return NextResponse.json(
        { success: false, message: "Unable to sign in. Please try again." },
        { status: 500 }
      );
    }

    const response = NextResponse.json({
      success: true,
      handle: profile.handle,
    });
    setEditCookie(response, profile.handle, token);
    return response;
  } catch (err) {
    console.error("POST /api/login error:", err);
    return NextResponse.json(
      { success: false, message: "Unable to sign in. Please try again." },
      { status: 500 }
    );
  }
}
