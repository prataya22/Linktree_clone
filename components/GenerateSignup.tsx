"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  AppleIcon,
  GoogleIcon,
  PasswordToggleIcon,
} from "@/components/AuthIcons";
import LinktreeLogo from "@/components/LinktreeLogo";
import { logoutProfile } from "@/lib/logout";
import {
  type AccountLink,
  isValidAccountLink,
  isValidEmail,
  MAX_LINK_TITLE_LENGTH,
  MAX_LINKS,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  isValidHandle,
  sanitizeHandle,
} from "@/lib/validation";

const PREVIEW_LINKS = [
  { label: "Latest YouTube video", accent: "bg-white text-[#1e2330]" },
  { label: "Shop my merch", accent: "bg-[#d2e823] text-[#1e2330]" },
  { label: "Join the community", accent: "bg-white/95 text-[#1e2330]" },
];

function isAccountLink(value: unknown): value is AccountLink {
  return (
    value !== null &&
    typeof value === "object" &&
    "title" in value &&
    typeof value.title === "string" &&
    "url" in value &&
    typeof value.url === "string"
  );
}

function getLinkValidationError(links: AccountLink[]): string {
  if (links.length < 1 || links.length > MAX_LINKS) {
    return `Add between 1 and ${MAX_LINKS} account links.`;
  }

  for (let i = 0; i < links.length; i++) {
    const label = `Link ${i + 1}`;
    const title = links[i].title.trim();
    const rawUrl = links[i].url.trim();

    if (!title) {
      return `${label} needs a title.`;
    }
    if (title.length > MAX_LINK_TITLE_LENGTH) {
      return `${label} title must be ${MAX_LINK_TITLE_LENGTH} characters or fewer.`;
    }
    if (!rawUrl) {
      return `${label} needs a URL starting with http:// or https://.`;
    }
    if (!isValidAccountLink(links[i])) {
      return `${label} needs a valid http:// or https:// URL.`;
    }
  }

  return "";
}

function getResponseMessage(body: unknown): string {
  return body !== null &&
    typeof body === "object" &&
    "message" in body &&
    typeof body.message === "string"
    ? body.message
    : "";
}

export default function GenerateSignup() {
  const navigation = useRouter();
  const searchParams = useSearchParams();
  const initialHandle = sanitizeHandle(searchParams.get("handle") ?? "");
  const isEditMode = searchParams.get("edit") === "1";
  const flowKey = `${navigation.bfcacheId}:${isEditMode ? `edit:${initialHandle}` : "signup"}`;

  return (
    <GenerateSignupFlow
      key={flowKey}
      initialHandle={initialHandle}
      isEditMode={isEditMode}
    />
  );
}

function GenerateSignupFlow({
  initialHandle,
  isEditMode,
}: {
  initialHandle: string;
  isEditMode: boolean;
}) {
  const router = useRouter();

  const [handle, setHandle] = useState(initialHandle);
  const [hasInteractedWithHandle, setHasInteractedWithHandle] = useState(
    Boolean(initialHandle)
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<"signup" | "links" | "generated">(
    isEditMode ? "links" : "signup"
  );
  const [links, setLinks] = useState<AccountLink[]>(
    isEditMode ? [] : [{ title: "", url: "" }]
  );
  const [isLoadingLinks, setIsLoadingLinks] = useState(
    isEditMode && Boolean(initialHandle)
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingLinks, setIsSavingLinks] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const displayHandle = handle || "yourname";
  const isHandleValid = isValidHandle(handle);
  const handleError =
    hasInteractedWithHandle && !isHandleValid
      ? "Username must be between 3 and 30 characters (letters, numbers, ., _, -)."
      : "";
  const isEmailValid = isValidEmail(email.trim());
  const isPasswordValid =
    password.length >= MIN_PASSWORD_LENGTH &&
    password.length <= MAX_PASSWORD_LENGTH;
  const canSubmit = isHandleValid && isEmailValid && isPasswordValid;
  const canSaveLinks =
    links.length > 0 &&
    links.length <= MAX_LINKS &&
    links.every(isValidAccountLink);

  useEffect(() => {
    if (!isEditMode) return;
    if (!initialHandle) return;

    let cancelled = false;
    async function loadLinks() {
      try {
        const response = await fetch(
          `/api/links?handle=${encodeURIComponent(initialHandle)}`,
          { cache: "no-store" }
        );
        const body: unknown = await response.json().catch(() => null);
        if (!response.ok) {
          const message =
            getResponseMessage(body) ||
            "Unable to load your links. Please log in again.";
          if (!cancelled) {
            setError(message);
            toast.error(message);
          }
          return;
        }

        const savedLinks =
          body !== null &&
          typeof body === "object" &&
          "links" in body &&
          Array.isArray(body.links)
            ? body.links.filter(isAccountLink)
            : [];
        if (!cancelled) {
          setLinks(savedLinks.length ? savedLinks : [{ title: "", url: "" }]);
          if (savedLinks.length) {
            toast.info("Loaded your saved links.");
          }
        }
      } catch (err) {
        console.error("Link load request failed:", err);
        if (!cancelled) {
          const message = "Unable to load your links. Please try again.";
          setError(message);
          toast.error(message);
        }
      } finally {
        if (!cancelled) setIsLoadingLinks(false);
      }
    }

    void loadLinks();
    return () => {
      cancelled = true;
    };
  }, [initialHandle, isEditMode]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isSubmitting) return;

    if (!isHandleValid) {
      setHasInteractedWithHandle(true);
      setError("");
      const msg =
        "Username must be between 3 and 30 characters (letters, numbers, ., _, -).";
      toast.error(msg);
      return;
    }
    if (!isEmailValid) {
      const msg = "Please enter a valid email address.";
      setError(msg);
      toast.error(msg);
      return;
    }
    if (!isPasswordValid) {
      const msg = "Password must be between 8 and 256 characters.";
      setError(msg);
      toast.error(msg);
      return;
    }

    setError("");
    setIsSubmitting(true);

    const normalizedEmail = email.trim().toLowerCase();

    try {
      const response = await fetch("/api/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle, email: normalizedEmail, password }),
      });
      const responseBody: unknown = await response.json().catch(() => null);
      const message = getResponseMessage(responseBody);

      if (!response.ok) {
        const errorMsg = message || "Unable to create your Linktree. Please try again.";
        setError(errorMsg);
        toast.error(errorMsg);
        return;
      }

      if (
        responseBody !== null &&
        typeof responseBody === "object" &&
        "handle" in responseBody &&
        typeof responseBody.handle === "string"
      ) {
        setHandle(responseBody.handle);
      }
      if (
        responseBody !== null &&
        typeof responseBody === "object" &&
        "email" in responseBody &&
        typeof responseBody.email === "string"
      ) {
        setEmail(responseBody.email);
      } else {
        setEmail(normalizedEmail);
      }

      toast.success(message || "Account created! Add your links below.");
      setLinks([{ title: "", url: "" }]);
      setStep("links");
    } catch (err) {
      console.error("Signup request failed:", err);
      const errorMsg = "Unable to reach the server. Please try again.";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSaveLinks(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSavingLinks) return;

    const linkValidationError = getLinkValidationError(links);
    if (linkValidationError) {
      setError(linkValidationError);
      toast.error(linkValidationError);
      return;
    }

    setError("");
    setIsSavingLinks(true);

    try {
      const response = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle, links }),
      });
      const responseBody: unknown = await response.json().catch(() => null);
      const message = getResponseMessage(responseBody);

      if (!response.ok) {
        const errorMsg = message || "Unable to save your links. Please try again.";
        setError(errorMsg);
        toast.error(errorMsg);
        return;
      }

      if (
        responseBody !== null &&
        typeof responseBody === "object" &&
        "links" in responseBody &&
        Array.isArray(responseBody.links)
      ) {
        const savedLinks = responseBody.links.filter(isAccountLink);
        if (savedLinks.length) {
          setLinks(savedLinks);
        }
      }

      toast.success(message || "Your Linktree links have been saved!");
      setStep("generated");
    } catch (err) {
      console.error("Link save request failed:", err);
      const errorMsg = "Unable to reach the server. Please try again.";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsSavingLinks(false);
    }
  }

  async function handleLogout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      const message = await logoutProfile(handle);
      toast.success(message);
      router.replace("/login");
    } catch (err) {
      console.error("Logout request failed:", err);
      toast.error(
        err instanceof Error ? err.message : "Unable to log out. Please try again."
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (step !== "signup") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f7f5] px-5 py-12">
        <section className="w-full max-w-xl rounded-3xl border border-[#e0e2d9] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="cursor-pointer text-sm font-semibold text-[#676b5f] underline underline-offset-2 transition hover:text-[#1e2330] disabled:cursor-wait disabled:opacity-60"
            >
              {isLoggingOut ? "Logging out..." : "Log out"}
            </button>
          </div>
          {step === "links" ? (
            <>
              <header className="text-center">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1e2330] sm:text-4xl">
                  {isEditMode ? "Edit your links" : "Add your links"}
                </h1>
                <p className="mt-3 text-sm font-medium text-[#676b5f]">
                  Add your social accounts and other destinations.
                </p>
                <p className="mt-2 text-sm font-semibold text-[#254f1a]">
                  Your handle is fixed: linktr.ee/{handle}
                </p>
              </header>

              {isLoadingLinks ? (
                <p className="mt-8 text-center text-sm text-[#676b5f]" role="status">
                  Loading your links...
                </p>
              ) : isEditMode && (!initialHandle || (error && links.length === 0)) ? (
                <div className="mt-8 text-center">
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {error || "A valid handle is required to edit links."}
                  </p>
                  <Link
                    href="/login"
                    className="mt-4 inline-block text-sm font-semibold text-[#8129d9] underline underline-offset-2"
                  >
                    Return to login
                  </Link>
                </div>
              ) : (
                <form
                  onSubmit={handleSaveLinks}
                  noValidate
                  className="mt-8 flex flex-col gap-4"
                >
                  {links.map((link, index) => (
                    <fieldset
                      key={index}
                      className="flex flex-col gap-3 rounded-2xl border border-[#e0e2d9] bg-[#f6f7f5] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <legend className="text-sm font-semibold text-[#1e2330]">
                          Account link {index + 1}
                        </legend>
                        {links.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              setLinks((current) =>
                                current.filter(
                                  (_, linkIndex) => linkIndex !== index
                                )
                              );
                              if (error) setError("");
                              toast.info("Link removed.");
                            }}
                            className="cursor-pointer text-sm font-medium text-[#676b5f] underline underline-offset-2 hover:text-[#1e2330]"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <input
                        aria-label={`Link ${index + 1} title`}
                        value={link.title}
                        onChange={(event) => {
                          setLinks((current) =>
                            current.map((item, linkIndex) =>
                              linkIndex === index
                                ? { ...item, title: event.target.value }
                                : item
                            )
                          );
                          if (error) setError("");
                        }}
                        maxLength={MAX_LINK_TITLE_LENGTH}
                        placeholder="Account name (e.g. Instagram)"
                        className="h-12 w-full rounded-xl border-2 border-transparent bg-white px-4 text-sm font-medium text-[#1e2330] placeholder:text-[#676b5f] transition focus:border-[#1e2330] focus:outline-none"
                      />
                      <input
                        aria-label={`Link ${index + 1} URL`}
                        type="url"
                        value={link.url}
                        onChange={(event) => {
                          setLinks((current) =>
                            current.map((item, linkIndex) =>
                              linkIndex === index
                                ? { ...item, url: event.target.value }
                                : item
                            )
                          );
                          if (error) setError("");
                        }}
                        placeholder="https://..."
                        className="h-12 w-full rounded-xl border-2 border-transparent bg-white px-4 text-sm font-medium text-[#1e2330] placeholder:text-[#676b5f] transition focus:border-[#1e2330] focus:outline-none"
                      />
                    </fieldset>
                  ))}

                  {links.length < MAX_LINKS && (
                    <button
                      type="button"
                      onClick={() => {
                        setLinks((current) => [
                          ...current,
                          { title: "", url: "" },
                        ]);
                        if (error) setError("");
                        toast.info("Added a new link field.");
                      }}
                      className="h-12 cursor-pointer rounded-xl border border-dashed border-[#b9bcb2] text-sm font-semibold text-[#1e2330] transition hover:bg-[#f6f7f5]"
                    >
                      + Add another link
                    </button>
                  )}

                  {error && (
                    <p role="alert" className="text-sm font-medium text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSavingLinks}
                    className={`h-13 w-full cursor-pointer rounded-full text-base font-semibold transition ${
                      canSaveLinks && !isSavingLinks
                        ? "bg-[#8129d9] text-white hover:-translate-y-px hover:bg-[#6e1fc0]"
                        : "bg-[#e0e2d9] text-[#676b5f] hover:bg-[#d3d5cc]"
                    }`}
                  >
                    {isSavingLinks ? "Saving links..." : "Generate Linktree"}
                  </button>
                </form>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center text-center">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1e2330]">
                Your Linktree is live!
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#4b5154]">
                Share your profile and all your accounts from one place.
              </p>
              <Link
                href={`/${handle}`}
                className="mt-6 w-full rounded-xl bg-[#f6f7f5] px-5 py-4 text-sm font-semibold text-[#8129d9] underline underline-offset-2"
              >
                linktr.ee/{handle}
              </Link>
              <div className="mt-5 w-full rounded-2xl border border-[#e0e2d9] bg-[#f6f7f5] p-4 text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#676b5f]">
                  Saved profile details
                </p>
                <p className="mt-2 text-sm text-[#1e2330]">
                  <span className="font-semibold">Handle:</span> @{handle}
                </p>
                {email && (
                  <p className="mt-1 text-sm text-[#1e2330]">
                    <span className="font-semibold">Email:</span> {email}
                  </p>
                )}
                <ul className="mt-3 flex flex-col gap-2">
                  {links.map((link, index) => (
                    <li
                      key={`${link.url}-${index}`}
                      className="rounded-xl bg-white px-3 py-2 text-sm"
                    >
                      <p className="font-semibold text-[#1e2330]">{link.title}</p>
                      <p className="truncate text-xs text-[#676b5f]">{link.url}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStep("links");
                  toast.info("You can now edit your links.");
                }}
                className="mt-6 h-12 w-full cursor-pointer rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#eff0ec]"
              >
                Edit links
              </button>
            </div>
          )}
        </section>
      </main>
    );
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-white md:grid-cols-2">
      {/* Left column: Auth form */}
      <div className="flex flex-col px-5 pb-12 pt-6 sm:px-10 lg:px-14 lg:pt-8">
        <header className="flex items-center justify-between">
          <Link href="/" aria-label="Back to Linktree home" className="inline-flex items-center">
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
                  Join Linktree
                </h1>
                <p className="mt-3 text-base font-medium text-[#676b5f]">
                  Sign up for free!
                </p>

                {initialHandle && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#e8efd6] px-4 py-1.5 text-sm font-semibold text-[#254f1a]">
                    <span
                      className="size-2 rounded-full bg-[#254f1a]"
                      aria-hidden="true"
                    />
                    Claiming linktr.ee/{handle || initialHandle}
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="signup-handle"
                    className="sr-only"
                  >
                    Linktree username
                  </label>
                  <div className="flex h-13 items-center rounded-xl border-2 border-transparent bg-[#f6f7f5] px-4 transition focus-within:border-[#1e2330] focus-within:bg-white">
                    <span className="shrink-0 select-none text-sm font-semibold text-[#676b5f] sm:text-base">
                      linktr.ee/
                    </span>
                    <input
                      id="signup-handle"
                      name="handle"
                      type="text"
                      value={handle}
                      onChange={(e) => {
                        setHasInteractedWithHandle(true);
                        setHandle(sanitizeHandle(e.target.value));
                        if (error) setError("");
                      }}
                      placeholder="yourname"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      autoComplete="username"
                      aria-invalid={Boolean(handleError)}
                      aria-describedby={handleError ? "signup-handle-error" : undefined}
                      required
                      className="h-full w-full min-w-0 bg-transparent text-sm font-medium text-[#1e2330] placeholder:text-[#9a9d94] focus:outline-none sm:text-base"
                    />
                    {isHandleValid && (
                      <svg
                        className="size-5 shrink-0 text-[#254f1a]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-label="Valid username"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                  {handleError && (
                    <p
                      id="signup-handle-error"
                      role="alert"
                      className="mt-2 text-sm font-medium text-red-600"
                    >
                      {handleError}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="signup-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Email"
                    autoComplete="email"
                    required
                    className="h-13 w-full rounded-xl border-2 border-transparent bg-[#f6f7f5] px-4 text-sm font-medium text-[#1e2330] placeholder:text-[#676b5f] transition focus:border-[#1e2330] focus:bg-white focus:outline-none sm:text-base"
                  />
                </div>

                <div>
                  <label htmlFor="signup-password" className="sr-only">
                    Password
                  </label>
                  <div className="flex h-13 items-center rounded-xl border-2 border-transparent bg-[#f6f7f5] px-4 transition focus-within:border-[#1e2330] focus-within:bg-white">
                    <input
                      id="signup-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Password (8+ characters)"
                      autoComplete="new-password"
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
                  {isSubmitting ? "Creating account..." : "Create account"}
                </button>
              </form>

              <p className="mt-4 text-center text-xs leading-relaxed text-[#676b5f]">
                By clicking <strong className="font-semibold text-[#1e2330]">Create account</strong>, you agree to Linktree&rsquo;s{" "}
                <a href="#" className="underline underline-offset-2 hover:text-[#1e2330]">
                  privacy notice
                </a>
                ,{" "}
                <a href="#" className="underline underline-offset-2 hover:text-[#1e2330]">
                  T&amp;Cs
                </a>{" "}
                and to receive offers, news and updates.
              </p>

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
                    toast.info("Google sign-up isn't connected yet. Use email above to continue.")
                  }
                  className="flex h-12.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#f6f7f5]"
                >
                  <GoogleIcon />
                  Continue with Google
                </button>

                <button
                  type="button"
                  onClick={() =>
                    toast.info("Apple sign-up isn't connected yet. Use email above to continue.")
                  }
                  className="flex h-12.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#f6f7f5]"
                >
                  <AppleIcon />
                  Continue with Apple
                </button>
              </div>

              <p className="mt-8 text-center text-sm text-[#676b5f]">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#8129d9] underline underline-offset-2 hover:text-[#6e1fc0]"
                >
                  Log in
                </Link>
              </p>
        </main>
      </div>

      {/* Right column: Live Linktree visual preview */}
      <aside
        aria-label="Live Linktree preview"
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#2665d6] p-8 md:p-6 lg:p-12"
      >
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-96 rounded-full bg-[#e9c0e9]/35 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-20 size-96 rounded-full bg-[#d2e823]/40 blur-2xl"
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-80 max-w-full rounded-[2.75rem] border-8 border-[#1e2330] bg-[#502274] px-6 pb-8 pt-10 text-center shadow-2xl">
            <div className="mx-auto mb-4 size-20 overflow-hidden rounded-full border-4 border-[#d2e823] bg-white">
              <Image
                src="/selenagomez.avif"
                alt="Creator avatar preview"
                width={80}
                height={80}
                className="size-full object-cover"
              />
            </div>

            <p className="truncate font-display text-xl font-extrabold text-white">
              @{displayHandle}
            </p>
            <p className="mt-1 text-xs font-medium text-[#e9c0e9]">
              Everything you create, in one link.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {PREVIEW_LINKS.map((item) => (
                <div
                  key={item.label}
                  className={`flex h-12 items-center justify-center rounded-full px-4 text-sm font-semibold shadow-sm ${item.accent}`}
                >
                  {item.label}
                </div>
              ))}
            </div>

            <div className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white">
              <span>linktr.ee/</span>
              <span className="max-w-36 truncate text-[#d2e823]">
                {displayHandle}
              </span>
            </div>
          </div>

          <p className="mt-8 max-w-sm text-center text-lg font-semibold leading-snug text-white">
            Join 70M+ creators, artists, and brands sharing everything from one
            simple link.
          </p>
        </div>
      </aside>
    </div>
  );
}
