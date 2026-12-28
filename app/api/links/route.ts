import { verifyEditToken } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import {
  type AccountLink,
  getEditCookieName,
  isValidHandle,
  MAX_LINKS,
  parseAccountLink,
} from "@/lib/validation";
import type { MongoClient } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const handle = (request.nextUrl.searchParams.get("handle") ?? "")
      .trim()
      .toLowerCase();
    if (!isValidHandle(handle)) {
      return NextResponse.json(
        { message: "Please provide a valid handle." },
        { status: 400 }
      );
    }

    const editToken = request.cookies.get(getEditCookieName(handle))?.value;
    if (!editToken) {
      return NextResponse.json(
        { message: "Profile editing is not authorized." },
        { status: 401 }
      );
    }

    const client: MongoClient = await clientPromise;
    const profile = await client
      .db("linktree")
      .collection("links")
      .findOne<{ handle: string; links?: AccountLink[]; editTokenHash?: string }>(
        { handle },
        { projection: { handle: 1, links: 1, editTokenHash: 1 } }
      );

    if (!profile || typeof profile.editTokenHash !== "string") {
      return NextResponse.json(
        { message: "This Linktree handle was not found." },
        { status: 404 }
      );
    }

    if (!verifyEditToken(editToken, profile.editTokenHash)) {
      return NextResponse.json(
        { message: "Profile editing is not authorized." },
        { status: 401 }
      );
    }

    return NextResponse.json({ links: profile.links ?? [] });
  } catch (err) {
    console.error("GET /api/links error:", err);
    return NextResponse.json(
      { message: "Failed to load your Linktree links." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json().catch(() => null);

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid JSON body." },
        { status: 400 }
      );
    }

    const payload = body as Record<string, unknown>;
    const handle =
      typeof payload.handle === "string"
        ? payload.handle.trim().toLowerCase()
        : "";

    if (!isValidHandle(handle)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid handle." },
        { status: 400 }
      );
    }

    const editToken = request.cookies.get(getEditCookieName(handle))?.value;
    if (!editToken) {
      return NextResponse.json(
        { success: false, message: "Profile editing is not authorized." },
        { status: 401 }
      );
    }

    if (
      !Array.isArray(payload.links) ||
      payload.links.length < 1 ||
      payload.links.length > MAX_LINKS
    ) {
      return NextResponse.json(
        { success: false, message: `Add between 1 and ${MAX_LINKS} account links.` },
        { status: 400 }
      );
    }

    const links: AccountLink[] = [];
    for (const value of payload.links) {
      const parsed = parseAccountLink(value);
      if (!parsed) {
        return NextResponse.json(
          {
            success: false,
            message: "Each link needs a title and a valid http or https URL.",
          },
          { status: 400 }
        );
      }
      links.push(parsed);
    }

    const client: MongoClient = await clientPromise;
    const collection = client.db("linktree").collection("links");
    const profile = await collection.findOne(
      { handle },
      { projection: { editTokenHash: 1 } }
    );

    if (!profile || typeof profile.editTokenHash !== "string") {
      return NextResponse.json(
        { success: false, message: "This Linktree handle was not found." },
        { status: 404 }
      );
    }

    if (!verifyEditToken(editToken, profile.editTokenHash)) {
      return NextResponse.json(
        { success: false, message: "Profile editing is not authorized." },
        { status: 401 }
      );
    }

    const update = await collection.updateOne(
      { _id: profile._id },
      { $set: { links, updatedAt: new Date() } }
    );

    if (update.matchedCount !== 1) {
      return NextResponse.json(
        { success: false, message: "This Linktree handle was not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your Linktree links have been saved.",
      handle,
      links,
    });
  } catch (err) {
    console.error("POST /api/links error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to save your Linktree links." },
      { status: 500 }
    );
  }
}
