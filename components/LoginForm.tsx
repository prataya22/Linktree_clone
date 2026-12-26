"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function LoginForm() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isIdentifierValid = identifier.trim().length >= 3;
  const isPasswordValid = password.length >= 6;
  const canSubmit = isIdentifierValid && isPasswordValid;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("");

    if (!isIdentifierValid) {
      setError("Please enter your email or Linktree username.");
      return;
    }
    if (!isPasswordValid) {
      setError("Please enter your password (at least 6 characters).");
      return;
    }

    setError("");
    setSubmitted(true);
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
            <svg
              className="h-auto w-26 text-[#1e2330] sm:w-28"
              viewBox="0 0 1198 248"
              fill="currentColor"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 25.5326H33.7257V202.802H127.205V233.988H0V25.5326ZM160.564 25.5326C172.111 25.5326 181.642 34.469 181.642 45.9586C181.642 57.6307 172.111 66.9318 160.564 66.9318C148.833 66.9318 139.485 57.6307 139.485 45.9586C139.485 34.469 148.833 25.5326 160.564 25.5326ZM144.067 83.7103H176.51V233.988H144.067V83.7103ZM195.572 83.7103H228.015V104.501C237.546 88.6345 254.042 79.6981 275.854 79.6981C311.046 79.6981 333.041 107.054 333.041 150.46V233.988H300.598V153.378C300.598 125.292 288.318 109.425 265.956 109.425C241.579 109.425 228.015 126.021 228.015 156.113V233.988H195.572V83.7103ZM350.087 25.5326H382.53V157.39L443.016 83.8927H483.707L419.188 159.031L483.707 233.988H443.016L382.53 160.673V233.988H350.087V25.5326ZM496.354 45.4114H529.347V83.7103H567.838V110.519H529.347V187.847C529.347 197.695 535.395 203.713 544.743 203.713H566.372V233.988H540.344C512.117 233.988 496.354 217.392 496.354 187.847V45.4114ZM584.5 83.7103H614.577V102.313C622.642 88.0873 636.022 79.6981 652.519 79.6981C657.468 79.6981 660.217 79.8805 663.883 81.1571V111.249C661.683 110.702 658.384 110.155 651.786 110.155C627.958 110.155 614.761 130.034 614.761 164.503V233.988H582.318V83.7103H584.5ZM739.582 79.6981C775.324 79.6981 813.999 101.218 813.999 162.314V166.691H697.792C700.358 193.5 715.938 208.273 741.965 208.273C760.661 208.273 776.607 198.242 780.09 184.199H813.082C809.783 214.291 778.44 238 741.965 238C695.226 238 665.899 207.726 665.899 158.667C665.899 115.261 694.309 79.6981 739.582 79.6981ZM779.54 139.882C774.958 121.28 760.294 109.608 739.766 109.608C719.97 109.608 706.04 121.644 700.541 139.882H779.54ZM902.162 79.6981C937.904 79.6981 976.578 101.218 976.578 162.314V166.691H860.372C862.938 193.5 878.517 208.273 904.545 208.273C923.241 208.273 939.187 198.242 942.669 184.199H975.662C972.363 214.291 941.02 238 904.545 238C857.805 238 828.479 207.726 828.479 158.667C828.479 115.261 856.706 79.6981 902.162 79.6981ZM941.936 139.882C937.354 121.28 922.691 109.608 901.979 109.608C882.183 109.608 868.253 121.644 862.754 139.882H941.936ZM984.643 79.1509H1042.56L1001.32 40.1226L1024.05 16.9609L1063.28 57.0835V0H1097.37V57.0835L1136.59 16.9609L1159.32 40.1226L1118.08 79.1509H1176V111.431H1117.71L1159.14 151.554L1136.41 174.169L1080.14 117.815L1023.87 174.169L1001.14 151.554L1042.56 111.431H984.277V79.1509H984.643ZM1063.46 157.572H1097.55V234.17H1063.46V157.572Z" />
            </svg>
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-[#676b5f] transition-colors hover:text-[#1e2330]"
          >
            Back to home
          </Link>
        </header>

        <main className="mx-auto my-auto flex w-full max-w-md flex-col py-12 lg:py-16">
          {submitted ? (
            <div className="flex flex-col items-center rounded-3xl border border-[#e0e2d9] bg-[#f6f7f5] p-8 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-[#d2e823] text-[#254f1a]">
                <svg
                  className="size-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#1e2330]">
                Signed in
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#4b5154]">
                Welcome back,{" "}
                <span className="font-semibold text-[#1e2330]">
                  {identifier.trim()}
                </span>
                .
              </p>
              <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="h-12 flex-1 cursor-pointer rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#eff0ec]"
                >
                  Back to login
                </button>
                <Link
                  href="/"
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#1e2330] px-5 text-sm font-semibold text-white transition hover:bg-[#2e3446]"
                >
                  Go to home
                </Link>
              </div>
            </div>
          ) : (
            <>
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
                      required
                      className="h-full w-full min-w-0 bg-transparent text-sm font-medium text-[#1e2330] placeholder:text-[#676b5f] focus:outline-none sm:text-base"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="ml-2 shrink-0 cursor-pointer text-[#676b5f] transition-colors hover:text-[#1e2330]"
                    >
                      {showPassword ? (
                        <svg
                          className="size-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg
                          className="size-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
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
                  className={`mt-1 h-13 w-full cursor-pointer rounded-full text-base font-semibold transition ${
                    canSubmit
                      ? "bg-[#8129d9] text-white hover:-translate-y-px hover:bg-[#6e1fc0]"
                      : "bg-[#e0e2d9] text-[#676b5f] hover:bg-[#d3d5cc]"
                  }`}
                >
                  Log in
                </button>
              </form>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-[#8129d9]">
                <button
                  type="button"
                  onClick={() =>
                    setNotice("Password reset isn't connected yet.")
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
                    setNotice("Username recovery isn't connected yet.")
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
                    setNotice(
                      "Google login isn't connected yet. Use email or username above to try the flow."
                    )
                  }
                  className="flex h-12.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#f6f7f5]"
                >
                  <svg
                    className="size-5 shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Continue with Google
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      "Apple login isn't connected yet. Use email or username above to try the flow."
                    )
                  }
                  className="flex h-12.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#d6d8d0] bg-white px-5 text-sm font-semibold text-[#1e2330] transition hover:bg-[#f6f7f5]"
                >
                  <svg
                    className="size-5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.18 0-.36-.02-.53-.06.01-.18.04-.56.04-.95 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.22.05.45.05.68zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  Continue with Apple
                </button>
              </div>

              {notice && (
                <p className="mt-3 text-center text-xs font-medium text-[#676b5f]">
                  {notice}
                </p>
              )}

              <p className="mt-8 text-center text-sm text-[#676b5f]">
                Don&rsquo;t have an account?{" "}
                <Link
                  href="/generate"
                  className="font-semibold text-[#8129d9] underline underline-offset-2 hover:text-[#6e1fc0]"
                >
                  Sign up
                </Link>
              </p>
            </>
          )}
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
