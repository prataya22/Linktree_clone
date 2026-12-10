import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import localFont from "next/font/local";  

const linksans = localFont({
  src: [
    {
      path: "./fonts/LinkSans-LinkSansVF.woff2",
      weight: "400",
      style: "normal",
    },
  ],
});

const poppins = localFont({
  src: [
    {
      path: "./fonts/Poppins-ExtraBold.ttf",
      weight: "400",
      style: "normal",
    },
  ],
});

const Anybody = localFont({
  src: [
    {
      path: "./fonts/Anybody-VariableFont_wdthwght.woff2",
      weight: "400",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "Link in bio tool: Everything you are, in one simple link | Linktree",
  description:"Join 70M+ creators and sell, share & curate everything you do online. One bio link—your Linktree—brings it all together for your audience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${Anybody.className} ${linksans.className} ${poppins.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col ">
        <Navbar />
        {children}
        </body>
    </html>
  );
}
