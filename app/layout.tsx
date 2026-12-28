import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastProvider from "@/components/ToastProvider";
import "./globals.css";

const linksans = localFont({
  src: "./fonts/LinkSans-LinkSansVF.woff2",
  variable: "--font-linksans",
  display: "swap",
});

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  weight: "800",
  style: "normal",
  variable: "--font-poppins",
  display: "swap",
});

const anybody = localFont({
  src: "./fonts/Anybody-VariableFont_wdthwght.woff2",
  variable: "--font-anybody-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Link in bio tool: Everything you are, in one simple link | Linktree",
  description:
    "Join 70M+ creators and sell, share & curate everything you do online. One bio link—your Linktree—brings it all together for your audience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${linksans.variable} ${poppins.variable} ${anybody.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden font-sans text-[#1e2330]">
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        {children}
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <ToastProvider />
      </body>
    </html>
  );
}
