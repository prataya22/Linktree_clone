import type { Metadata } from "next";
import { Suspense } from "react";
import GenerateSignup from "@/components/GenerateSignup";

export const metadata: Metadata = {
  title: "Sign up for free | Linktree",
  description:
    "Claim your Linktree username and start sharing everything you create, curate, and sell from one simple link.",
};

function SignupFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <p className="text-sm font-medium text-[#676b5f]">Loading&hellip;</p>
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense fallback={<SignupFallback />}>
      <GenerateSignup />
    </Suspense>
  );
}
