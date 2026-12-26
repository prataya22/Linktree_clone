"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      "The Linktree Blog",
      "Engineering Blog",
      "Marketplace",
      "What\u2019s New",
      "About",
      "Press",
      "Careers",
      "Link in Bio",
      "Social Good",
      "Contact",
    ],
  },
  {
    title: "Community",
    links: [
      "Linktree for Enterprise",
      "2023 Creator Report",
      "2022 Creator Report",
      "Charities",
      "What\u2019s Trending",
      "Creator Profile Directory",
      "Explore Templates",
    ],
  },
  {
    title: "Support",
    links: [
      "Help Topics",
      "Getting Started",
      "Linktree Pro",
      "Features & How-Tos",
      "FAQs",
      "Report a Violation",
    ],
  },
  {
    title: "Trust & Legal",
    links: [
      "Terms & Conditions",
      "Privacy Notice",
      "Cookie Notice",
      "Trust Center",
      "Cookies Preferences",
      "Transparency Report",
      "Law Enforcement Access Policy",
    ],
  },
];

const SOCIAL_LINKS = [
  {
    label: "Linktree",
    href: "#",
    path: "M13.5108 5.85343L17.5158 1.73642L19.8404 4.11701L15.6393 8.12199H21.5488V11.4268H15.6113L19.8404 15.5345L17.5158 17.8684L11.7744 12.099L6.03299 17.8684L3.70842 15.5438L7.93745 11.4361H2V8.12199H7.90944L3.70842 4.11701L6.03299 1.73642L10.038 5.85343V0H13.5108V5.85343ZM10.038 16.16H13.5108V24.0019H10.038V16.16Z",
  },
  {
    label: "Threads",
    href: "#",
    path: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.182.408-2.256 1.332-3.023.88-.73 2.123-1.149 3.5-1.18 1.01-.024 1.946.066 2.804.267-.084-.822-.338-1.466-.761-1.92-.528-.565-1.318-.855-2.349-.861h-.026c-.832 0-1.938.227-2.642 1.245l-1.747-1.206c.96-1.391 2.523-2.161 4.39-2.161h.044c3.133.019 4.999 1.855 5.217 5.146.113.047.224.095.333.146 1.332.617 2.333 1.547 2.893 2.688.786 1.602.86 4.19-1.262 6.266-1.855 1.816-4.104 2.596-7.289 2.62zm.184-9.031c-1.503.035-2.707.523-2.665 1.317.028.532.363.938.898 1.285.565.367 1.335.534 2.111.491 1.064-.057 1.849-.445 2.398-1.129.383-.477.668-1.125.847-1.924-.978-.232-2.067-.31-3.589-.04z",
  },
  {
    label: "TikTok",
    href: "#",
    path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
];

export default function Footer() {
  const pathname = usePathname();
  if (["/generate", "/login"].includes(pathname)) return null;

  return (
    <footer className="relative overflow-hidden bg-[#502274] px-4 pb-12 pt-20 text-[#1e2330] sm:px-8 sm:pt-28 lg:px-16 lg:pb-16 lg:pt-36">
      <Image
        className="pointer-events-none absolute -left-20 top-2 z-0 h-auto w-40 rotate-10 select-none opacity-35 sm:-left-14 sm:top-6 sm:w-64 sm:opacity-60 lg:-left-10 lg:top-12 lg:w-72 lg:opacity-65 xl:-left-6 xl:top-16 xl:w-[clamp(22rem,32vw,33rem)] xl:opacity-100"
        src="/footer-person-illustration.svg"
        alt=""
        aria-hidden="true"
        width={616}
        height={953}
      />
      <Image
        className="pointer-events-none absolute -right-20 top-10 z-0 h-auto w-40 select-none opacity-35 sm:-right-20 sm:top-14 sm:w-60 sm:opacity-60 lg:-right-20 lg:top-44 lg:w-72 lg:opacity-70 xl:-right-20 xl:top-60 xl:w-[clamp(20rem,28vw,28rem)] xl:opacity-100"
        src="/footer-flower.svg"
        alt=""
        aria-hidden="true"
        width={600}
        height={708}
      />

      <div className="relative z-10 mx-auto w-full max-w-328">
        <div className="mb-14 text-center sm:mb-20 lg:mb-24">
          <h2 className="mx-auto max-w-[18ch] text-balance font-display text-[clamp(2rem,4.6vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-[#e9c0e9]">
            Jumpstart your corner of the internet today
          </h2>

          <form
            action="/generate"
            method="get"
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center"
          >
            <input
              id="footer-username"
              name="handle"
              type="text"
              aria-label="Claim your Linktree username"
              placeholder="linktr.ee/yourname"
              required
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              autoComplete="off"
              inputMode="text"
              enterKeyHint="go"
              className="h-14 w-full min-w-0 rounded-[0.625rem] border-2 border-transparent bg-white px-5 text-base font-medium text-[#1e2330] placeholder:text-[#676b5f] focus:border-[#d2e823] focus:outline-none focus:ring-3 focus:ring-[#d2e823]/35 sm:h-15 sm:max-w-72 sm:flex-1"
            />
            <button
              type="submit"
              className="h-14 shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-[#d2e823] px-7 text-base font-semibold text-[#1e2330] transition hover:-translate-y-px hover:bg-[#c5db17] sm:h-15 sm:px-8"
            >
              Claim your Linktree
            </button>
          </form>
        </div>

        <div className="rounded-3xl bg-white px-6 pb-7 pt-8 sm:px-10 sm:pb-9 sm:pt-12 lg:px-14 lg:pb-11 lg:pt-14">
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-10"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="mb-5 text-[1.375rem] font-bold leading-snug tracking-tight text-[#1e2330]">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-3.5">
                  {col.links.map((label) => (
                    <li key={label}>
                      <a
                        href="#"
                        className="text-sm font-medium leading-snug text-[#4b5154] underline-offset-4 transition-colors hover:text-[#1e2330] hover:underline"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:mt-14 lg:mt-18 lg:flex-row lg:items-center">
            <div className="flex w-full flex-wrap items-center gap-2.5 lg:w-auto">
              <Link
                href="/login"
                className="inline-flex h-13 flex-1 items-center justify-center whitespace-nowrap rounded-[0.625rem] bg-[#eff0ec] px-7 text-[0.95rem] font-semibold text-[#1e2330] transition hover:-translate-y-px hover:bg-[#e3e5df] sm:flex-none"
              >
                Log in
              </Link>
              <Link
                href="/generate"
                className="inline-flex h-13 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[#d2e823] px-7 text-[0.95rem] font-semibold text-[#1e2330] transition hover:-translate-y-px hover:bg-[#c5db17] sm:flex-none"
              >
                Get started for free
              </Link>
            </div>

            <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto lg:justify-end">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on the App Store"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1e2330] px-4.5 text-white transition hover:-translate-y-px hover:bg-[#2e3446]"
              >
                <svg
                  className="size-5.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.18 0-.36-.02-.53-.06.01-.18.04-.56.04-.95 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.22.05.45.05.68zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
                <span className="flex flex-col leading-[1.1]">
                  <span className="text-[0.5625rem] font-medium tracking-wide opacity-90">
                    Download on the
                  </span>
                  <span className="text-sm font-bold tracking-tight">
                    App Store
                  </span>
                </span>
              </a>

              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get it on Google Play"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1e2330] px-4.5 text-white transition hover:-translate-y-px hover:bg-[#2e3446]"
              >
                <svg
                  className="size-5.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 0 1-.61-1.44V3.254c0-.56.23-1.07.609-1.44zm11.242 11.245l2.688 2.688-11.22 6.478 8.532-9.166zm3.78-1.91l2.893 1.67a1 1 0 0 1 0 1.732l-2.893 1.67-2.997-2.536 2.997-2.536zM6.32 1.775l11.22 6.478-2.689 2.688-8.53-9.166z" />
                </svg>
                <span className="flex flex-col leading-[1.1]">
                  <span className="text-[0.5625rem] font-medium tracking-wide opacity-90">
                    GET IT ON
                  </span>
                  <span className="text-sm font-bold tracking-tight">
                    Google Play
                  </span>
                </span>
              </a>

              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex size-12 items-center justify-center rounded-full bg-[#1e2330] text-white transition hover:-translate-y-px hover:bg-[#2e3446]"
                  >
                    <svg
                      className="size-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center sm:mt-14">
          <div className="flex items-center justify-center gap-3">
            <Image
              className="h-9.5 w-auto rounded-[0.2rem]"
              src="/australian-aboriginal-flag.svg"
              alt="Australian Aboriginal Flag"
              width={100}
              height={61}
            />
            <Image
              className="h-9.5 w-auto rounded-[0.2rem]"
              src="/torres-strait-islander-flag.svg"
              alt="Torres Strait Islander Flag"
              width={100}
              height={68}
            />
          </div>
          <p className="mx-auto mt-6 max-w-232 text-sm font-medium leading-relaxed text-[#e9c0e9]">
            We acknowledge the Traditional Custodians of the land on which our
            office stands, the Wurundjeri people of the Kulin Nation, and pay
            our respects to Elders past, present and emerging. Linktree Pty Ltd
            (ABN 68 608 721 562), 1-9 Sackville St, Collingwood VIC 3066
          </p>
        </div>
      </div>
    </footer>
  );
}
