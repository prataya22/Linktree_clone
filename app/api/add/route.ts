import clientPromise from "@/lib/mongodb";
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
      typeof payload.handle === "string"
        ? payload.handle
            .trim()
            .toLowerCase()
            .replace(/^https?:\/\//, "")
            .replace(/^linktr\.ee\//, "")
            .replace(/^@/, "")
        : "";

    if (!handle || !/^[a-z0-9._-]{3,30}$/.test(handle)) {
      return NextResponse.json(
        {
          success: false,
          error: true,
          message: "Please provide a valid handle (3-30 characters: letters, numbers, ., _, -).",
          result: null,
        },
        { status: 400 }
      );
    }

    const email =
      typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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
      payload.password.length < 8
    ) {
      return NextResponse.json(
        {
          success: false,
          error: true,
          message: "Password must be at least 8 characters.",
          result: null,
        },
        { status: 400 }
      );
    }

    const client: MongoClient = await clientPromise;
    const db = client.db("linktree");
    const collection = db.collection("links");

    const existing = await collection.findOne({ handle });
    if (existing) {
      return NextResponse.json(
        {
          success: false,
          error: true,
          message: "This Linktree handle already exists!",
          result: null,
        },
        { status: 409 }
      );
    }

    const result = await collection.insertOne({
      handle,
      email,
      createdAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        error: false,
        message: "Your Linktree has been generated!",
        result,
      },
      { status: 201 }
    );
  } catch (err) {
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
