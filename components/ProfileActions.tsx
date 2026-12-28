"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { logoutProfile } from "@/lib/logout";

export default function ProfileActions({ handle }: { handle: string }) {
  const navigation = useRouter();

  return (
    <ProfileActionsContent
      key={`${navigation.bfcacheId}:${handle}`}
      handle={handle}
    />
  );
}

function ProfileActionsContent({ handle }: { handle: string }) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function checkSession() {
      try {
        const response = await fetch(
          `/api/links?handle=${encodeURIComponent(handle)}`,
          { cache: "no-store" }
        );
        if (!cancelled && response.ok) {
          setIsAuthorized(true);
        } else if (
          !cancelled &&
          response.status !== 401 &&
          response.status !== 404
        ) {
          toast.error("Unable to verify your session. Please refresh the page.");
        }
      } catch (err) {
        console.error("Profile session check failed:", err);
        if (!cancelled) {
          toast.error("Unable to verify your session. Please refresh the page.");
        }
      }
    }

    void checkSession();
    return () => {
      cancelled = true;
    };
  }, [handle]);

  async function handleLogout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      const message = await logoutProfile(handle);
      toast.success(message);
      router.replace("/login");
    } catch (err) {
      console.error("Profile logout failed:", err);
      toast.error(
        err instanceof Error ? err.message : "Unable to log out. Please try again."
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (!isAuthorized) return null;

  return (
    <nav
      aria-label="Profile management"
      className="mt-6 flex flex-wrap justify-center gap-3"
    >
      <button
        type="button"
        onClick={() =>
          router.push(
            `/generate?handle=${encodeURIComponent(handle)}&edit=1`
          )
        }
        className="h-11 cursor-pointer rounded-full bg-[#8129d9] px-5 text-sm font-semibold text-white transition hover:bg-[#6e1fc0]"
      >
        Edit links
      </button>
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="h-11 cursor-pointer rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#eff0ec] disabled:cursor-wait disabled:opacity-60"
      >
        {isLoggingOut ? "Logging out..." : "Log out"}
      </button>
    </nav>
  );
}
