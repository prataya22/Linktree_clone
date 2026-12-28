"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import {
  AppleIcon,
  GoogleIcon,
  PasswordToggleIcon,
} from "@/components/AuthIcons";
import LinktreeLogo from "@/components/LinktreeLogo";
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from "@/lib/validation";

export default function LoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isIdentifierValid = identifier.trim().length >= 3;
  const isPasswordValid =
    password.length >= MIN_PASSWORD_LENGTH &&
    password.length <= MAX_PASSWORD_LENGTH;
  const canSubmit = isIdentifierValid && isPasswordValid;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isSubmitting) return;
    if (!isIdentifierValid) {
      const msg = "Please enter your email or Linktree username.";
      setError(msg);
      toast.error(msg);
      return;
    }
    if (!isPasswordValid) {
      const msg = "Please enter a password between 8 and 256 characters.";
      setError(msg);
      toast.error(msg);
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const body: unknown = await response.json().catch(() => null);
      const message =
        body !== null &&
        typeof body === "object" &&
        "message" in body &&
        typeof body.message === "string"
          ? body.message
          : "";

      if (!response.ok) {
        const errorMsg = message || "Unable to sign in. Please try again.";
        setError(errorMsg);
        toast.error(errorMsg);
        return;
      }

      const handle =
        body !== null &&
        typeof body === "object" &&
        "handle" in body &&
        typeof body.handle === "string"
          ? body.handle
          : "";
      if (!handle) {
        const errorMsg = "Unable to load your profile. Please try again.";
        setError(errorMsg);
        toast.error(errorMsg);
        return;
      }

      toast.success(`Welcome back, @${handle}!`);
      router.replace(`/${encodeURIComponent(handle)}`);
    } catch (err) {
      console.error("Login request failed:", err);
      const errorMsg = "Unable to reach the server. Please try again.";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-2">
      {/* Left column: Login form */}
      <div className="flex flex-col px-5 pb-12 pt-6 sm:px-10 lg:px-14 lg:pt-8">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="Back to Linktree home"
            className="inline-flex items-center"
          >
            <LinktreeLogo className="h-auto w-26 text-[#1e2330] sm:w-28" />
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-[#676b5f] transition-colors hover:text-[#1e2330]"
          >
            Back to home
          </Link>
        </header>

        <main className="mx-auto my-auto flex w-full max-w-md flex-col py-12 lg:py-16">
              <div className="text-center">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#1e2330] sm:text-5xl">
                  Welcome back!
                </h1>
                <p className="mt-3 text-base font-medium text-[#676b5f]">
                  Log in to your Linktree
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 flex flex-col gap-4"
              >
                <div>
                  <label htmlFor="login-identifier" className="sr-only">
                    Email or username
                  </label>
                  <input
                    id="login-identifier"
                    name="identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Email or username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    autoComplete="username"
                    required
                    className="h-13 w-full rounded-xl border-2 border-transparent bg-[#f6f7f5] px-4 text-sm font-medium text-[#1e2330] placeholder:text-[#676b5f] transition focus:border-[#1e2330] focus:bg-white focus:outline-none sm:text-base"
                  />
                </div>

                <div>
                  <label htmlFor="login-password" className="sr-only">
                    Password
                  </label>
                  <div className="flex h-13 items-center rounded-xl border-2 border-transparent bg-[#f6f7f5] px-4 transition focus-within:border-[#1e2330] focus-within:bg-white">
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Password"
                      autoComplete="current-password"
                      minLength={8}
                      maxLength={256}
                      required
                      className="h-full w-full min-w-0 bg-transparent text-sm font-medium text-[#1e2330] placeholder:text-[#676b5f] focus:outline-none sm:text-base"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="ml-2 shrink-0 cursor-pointer text-[#676b5f] transition-colors hover:text-[#1e2330]"
                    >
                      <PasswordToggleIcon visible={showPassword} />
                    </button>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`mt-1 h-13 w-full cursor-pointer rounded-full text-base font-semibold transition ${
                    canSubmit && !isSubmitting
                      ? "bg-[#8129d9] text-white hover:-translate-y-px hover:bg-[#6e1fc0]"
                      : "bg-[#e0e2d9] text-[#676b5f] hover:bg-[#d3d5cc]"
                  }`}
                >
                  {isSubmitting ? "Signing in..." : "Log in"}
                </button>
              </form>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-[#8129d9]">
                <button
                  type="button"
                  onClick={() =>
                    toast.info("Password reset isn't connected yet.")
                  }
                  className="cursor-pointer underline underline-offset-2 hover:text-[#6e1fc0]"
                >
                  Forgot password?
                </button>
                <span className="text-[#676b5f]" aria-hidden="true">
                  &bull;
                </span>
                <button
                  type="button"
                  onClick={() =>
                    toast.info("Username recovery isn't connected yet.")
                  }
                  className="cursor-pointer underline underline-offset-2 hover:text-[#6e1fc0]"
                >
                  Forgot username?
                </button>
              </div>

              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-[#e0e2d9]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#676b5f]">
                  OR
                </span>
                <span className="h-px flex-1 bg-[#e0e2d9]" />
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() =>
                    toast.info(
                      "Google login isn't connected yet. Use email or username above to continue."
                    )
                  }
                  className="flex h-12.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#f6f7f5]"
                >
                  <GoogleIcon />
                  Continue with Google
                </button>

                <button
                  type="button"
                  onClick={() =>
                    toast.info(
                      "Apple login isn't connected yet. Use email or username above to continue."
                    )
                  }
                  className="flex h-12.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#f6f7f5]"
                >
                  <AppleIcon />
                  Continue with Apple
                </button>
              </div>

              <p className="mt-8 text-center text-sm text-[#676b5f]">
                Don&rsquo;t have an account?{" "}
                <Link
                  href="/generate"
                  className="font-semibold text-[#8129d9] underline underline-offset-2 hover:text-[#6e1fc0]"
                >
                  Sign up
                </Link>
              </p>
        </main>
      </div>

      {/* Right column: Branded showcase panel */}
      <aside
        aria-label="Linktree creator showcase"
        className="relative hidden overflow-hidden bg-[#502274] p-12 lg:flex lg:items-center lg:justify-center"
      >
        <div
          aria-hidden="true"
          className="absolute -left-24 -top-24 size-96 rounded-full bg-[#e9c0e9]/30 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-20 size-96 rounded-full bg-[#d2e823]/30 blur-2xl"
        />

        <div className="relative z-10 flex max-w-md flex-col items-center text-center">
          <Image
            src="/home3.avif"
            alt="Linktree customization and links preview"
            width={520}
            height={520}
            className="h-auto w-full rounded-4xl shadow-2xl"
          />
          <h2 className="mt-8 text-balance font-display text-3xl font-extrabold leading-tight text-[#e9c0e9]">
            Everything you are. In one simple link.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/85">
            Manage your links, track audience clicks, and grow your brand right
            from your dashboard.
          </p>
        </div>
      </aside>
    </div>
  );
}
