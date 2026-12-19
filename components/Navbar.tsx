"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Solutions", href: "/" },
  { label: "Features", href: "/" },
  { label: "Integrations", href: "/" },
  { label: "Resources", href: "/" },
  { label: "Pricing", href: "/" },
];

const Navbar = () => {
  const pathname = usePathname();
  const showNavbar = ["/", "/generate"].includes(pathname);

  if (!showNavbar) return null;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-6 sm:px-6 lg:top-8 lg:px-10">
      <nav
        aria-label="Primary navigation"
        className="relative mx-auto flex h-15 w-full max-w-360 items-center justify-between gap-2 rounded-full bg-white/95 py-2 pl-4 pr-2 shadow-[0_8px_32px_rgba(20,30,10,0.12)] backdrop-blur-md sm:h-20 sm:gap-4 sm:pl-7 sm:pr-3 lg:h-22"
      >
        <div className="flex min-w-0 items-center gap-4 xl:gap-10">
          <Link href="/" className="shrink-0" aria-label="Linktree Home">
            <svg
              className="h-auto w-20 sm:w-28"
              viewBox="0 0 1198 248"
              fill="currentColor"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 25.5326H33.7257V202.802H127.205V233.988H0V25.5326ZM160.564 25.5326C172.111 25.5326 181.642 34.469 181.642 45.9586C181.642 57.6307 172.111 66.9318 160.564 66.9318C148.833 66.9318 139.485 57.6307 139.485 45.9586C139.485 34.469 148.833 25.5326 160.564 25.5326ZM144.067 83.7103H176.51V233.988H144.067V83.7103ZM195.572 83.7103H228.015V104.501C237.546 88.6345 254.042 79.6981 275.854 79.6981C311.046 79.6981 333.041 107.054 333.041 150.46V233.988H300.598V153.378C300.598 125.292 288.318 109.425 265.956 109.425C241.579 109.425 228.015 126.021 228.015 156.113V233.988H195.572V83.7103ZM350.087 25.5326H382.53V157.39L443.016 83.8927H483.707L419.188 159.031L483.707 233.988H443.016L382.53 160.673V233.988H350.087V25.5326ZM496.354 45.4114H529.347V83.7103H567.838V110.519H529.347V187.847C529.347 197.695 535.395 203.713 544.743 203.713H566.372V233.988H540.344C512.117 233.988 496.354 217.392 496.354 187.847V45.4114ZM584.5 83.7103H614.577V102.313C622.642 88.0873 636.022 79.6981 652.519 79.6981C657.468 79.6981 660.217 79.8805 663.883 81.1571V111.249C661.683 110.702 658.384 110.155 651.786 110.155C627.958 110.155 614.761 130.034 614.761 164.503V233.988H582.318V83.7103H584.5ZM739.582 79.6981C775.324 79.6981 813.999 101.218 813.999 162.314V166.691H697.792C700.358 193.5 715.938 208.273 741.965 208.273C760.661 208.273 776.607 198.242 780.09 184.199H813.082C809.783 214.291 778.44 238 741.965 238C695.226 238 665.899 207.726 665.899 158.667C665.899 115.261 694.309 79.6981 739.582 79.6981ZM779.54 139.882C774.958 121.28 760.294 109.608 739.766 109.608C719.97 109.608 706.04 121.644 700.541 139.882H779.54ZM902.162 79.6981C937.904 79.6981 976.578 101.218 976.578 162.314V166.691H860.372C862.938 193.5 878.517 208.273 904.545 208.273C923.241 208.273 939.187 198.242 942.669 184.199H975.662C972.363 214.291 941.02 238 904.545 238C857.805 238 828.479 207.726 828.479 158.667C828.479 115.261 856.706 79.6981 902.162 79.6981ZM941.936 139.882C937.354 121.28 922.691 109.608 901.979 109.608C882.183 109.608 868.253 121.644 862.754 139.882H941.936ZM984.643 79.1509H1042.56L1001.32 40.1226L1024.05 16.9609L1063.28 57.0835V0H1097.37V57.0835L1136.59 16.9609L1159.32 40.1226L1118.08 79.1509H1176V111.431H1117.71L1159.14 151.554L1136.41 174.169L1080.14 117.815L1023.87 174.169L1001.14 151.554L1042.56 111.431H984.277V79.1509H984.643ZM1063.46 157.572H1097.55V234.17H1063.46V157.572Z" />
            </svg>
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
            href="/signup"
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
