"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LinktreeLogo from "@/components/LinktreeLogo";

const NAV_LINKS = [
  { label: "Solutions", href: "/" },
  { label: "Features", href: "/" },
  { label: "Integrations", href: "/" },
  { label: "Resources", href: "/" },
  { label: "Pricing", href: "/" },
];

const Navbar = () => {
  const pathname = usePathname();
  const showNavbar = pathname === "/";

  if (!showNavbar) return null;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-6 sm:px-6 lg:top-8 lg:px-10">
      <nav
        aria-label="Primary navigation"
        className="relative mx-auto flex h-15 w-full max-w-360 items-center justify-between gap-2 rounded-full bg-white/95 py-2 pl-4 pr-2 shadow-[0_8px_32px_rgba(20,30,10,0.12)] backdrop-blur-md sm:h-20 sm:gap-4 sm:pl-7 sm:pr-3 lg:h-22"
      >
        <div className="flex min-w-0 items-center gap-4 xl:gap-10">
          <Link href="/" className="shrink-0" aria-label="Linktree Home">
            <LinktreeLogo className="h-auto w-20 sm:w-28" />
          </Link>

          <ul className="hidden items-center gap-0.5 text-sm font-medium text-[#1e2330] lg:flex xl:gap-1 xl:text-base">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex items-center whitespace-nowrap rounded-xl px-2.5 py-2 transition-colors hover:bg-slate-200/80 xl:px-4 xl:py-2.5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link
            href="/login"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium text-[#1e2330] transition-colors hover:bg-gray-200 sm:px-5 sm:py-3 sm:text-base"
          >
            Log in
          </Link>
          <Link
            href="/generate"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gray-900 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-gray-800 sm:px-6 sm:py-3.5 sm:text-base"
          >
            Sign up free
          </Link>

          <details className="group lg:hidden">
            <summary
              aria-label="Toggle navigation menu"
              className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full text-[#1e2330] transition-colors hover:bg-gray-200 [&::-webkit-details-marker]:hidden"
            >
              <svg
                className="size-5 group-open:hidden"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
              <svg
                className="hidden size-5 group-open:block"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </summary>

            <ul className="absolute inset-x-0 top-[calc(100%+0.625rem)] flex flex-col gap-1 rounded-3xl bg-white p-3 shadow-[0_12px_36px_rgba(20,30,10,0.16)]">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-[#1e2330] transition-colors hover:bg-slate-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
