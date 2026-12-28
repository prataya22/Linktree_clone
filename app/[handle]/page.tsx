import clientPromise from "@/lib/mongodb";
import { io } from "next/cache";
import { type AccountLink, isValidHandle } from "@/lib/validation";
import type { MongoClient } from "mongodb";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProfileActions from "@/components/ProfileActions";

export default function HandlePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f6f7f5] px-6">
          <p className="text-sm font-medium text-[#676b5f]">
            Loading Linktree&hellip;
          </p>
        </main>
      }
    >
      <ProfilePage params={params} />
    </Suspense>
  );
}

async function ProfilePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle: rawHandle } = await params;
  const handle = rawHandle.trim().toLowerCase();
  if (!isValidHandle(handle)) notFound();

  await io();

  const client: MongoClient = await clientPromise;
  const profile = await client
    .db("linktree")
    .collection("links")
    .findOne<{ handle: string; links?: AccountLink[] }>(
      { handle },
      { projection: { handle: 1, links: 1 } }
    );

  if (!profile) notFound();

  const links = profile.links ?? [];
  return (
    <main className="flex min-h-screen justify-center bg-[#f6f7f5] px-6 py-16">
      <div className="w-full max-w-xl text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#1e2330]">
          @{profile.handle}
        </h1>
        <p className="mt-3 text-[#676b5f]">
          Everything you create, in one link.
        </p>

        <ProfileActions handle={profile.handle} />

        {links.length ? (
          <ul className="mt-8 flex flex-col gap-3">
            {links.map((link, index) => (
              <li key={`${link.url}-${index}`}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-center rounded-xl bg-white px-5 py-4 font-semibold text-[#1e2330] shadow-sm transition hover:-translate-y-px hover:shadow-md"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-sm text-[#676b5f]">
            This Linktree does not have any links yet.
          </p>
        )}

        <p className="mt-8 text-xs font-semibold text-[#676b5f]">
          linktr.ee/{profile.handle}
        </p>
      </div>
    </main>
  );
}
