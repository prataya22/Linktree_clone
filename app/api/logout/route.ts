import { clearEditCookie, verifyEditToken } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import { getEditCookieName, isValidHandle } from "@/lib/validation";
import type { MongoClient } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid logout request." },
        { status: 400 }
      );
    }

    const payload = body as Record<string, unknown>;
    const handle =
      typeof payload.handle === "string" ? payload.handle.trim() : "";
    if (!isValidHandle(handle)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid handle." },
        { status: 400 }
      );
    }

    const client: MongoClient = await clientPromise;
    const collection = client.db("linktree").collection("links");
    const profile = await collection.findOne<{ editTokenHash?: string }>(
      { handle },
      { projection: { editTokenHash: 1 } }
    );
    const editToken = request.cookies.get(getEditCookieName(handle))?.value;

    if (profile && typeof profile.editTokenHash === "string" && editToken) {
      if (!verifyEditToken(editToken, profile.editTokenHash)) {
        return NextResponse.json(
          { success: false, message: "Profile editing is not authorized." },
          { status: 401 }
        );
      }

      const update = await collection.updateOne(
        { handle, editTokenHash: profile.editTokenHash },
        { $unset: { editTokenHash: "" }, $set: { updatedAt: new Date() } }
      );

      if (update.matchedCount !== 1) {
        return NextResponse.json(
          { success: false, message: "Session changed. Please try again." },
          { status: 409 }
        );
      }
    }

    const response = NextResponse.json({
      success: true,
      message: "You have been logged out.",
    });
    clearEditCookie(response, handle);
    return response;
  } catch (err) {
    console.error("POST /api/logout error:", err);
    return NextResponse.json(
      { success: false, message: "Unable to log out. Please try again." },
      { status: 500 }
    );
  }
}
