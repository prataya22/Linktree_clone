"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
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

export default function Home() {
  const router = useRouter();
  const [text, setText] = useState("");

  const createTree = () => {
    router.push(`/generate?handle=${text}`);
  };
  return (
    <main>
      <section
        className={`home-hero bg-[#d2e823] grid font-bold ${poppins.className}`}
      >
        <div className="hero-copy flex justify-center flex-col">
          <p className="hero-title text-[#254F1A]">
            A link in bio built for you.
          </p>
          <p
            className={`hero-description text-[#254F1A] text-lg ${linksans.className}`}
          >
            Join 70M+ people using Linktree for their link in bio. One link to
            help you share everything you create, curate and sell from your
            Instagram, TikTok, Twitter, YouTube and other social media profiles.
          </p>
          <div className="hero-actions">
            <input
              id="username-header"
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
              className="max-h-16 rounded-xl border-none bg-white p-4 "
            />
            <button
              onClick={() => createTree()}
              className="bg-[#254F1A] text-lg rounded-full px-6 py-4 cursor-pointer text-slate-50 hover:-translate-y-px"
            >
              Get started for free
            </button>
          </div>
        </div>
        <div className="hero-art flex items-center justify-center flex-col gap-7">
          <Image
            className="hero-art-image rounded-4xl"
            src="/home.svg"
            alt="homepage image"
            loading="eager"
            width={600}
            height={300}
          />
          <Image
            className="hero-art-image rounded-4xl"
            src="/home2.svg"
            alt="homepage image"
            loading="eager"
            width={600}
            height={300}
          />
        </div>
      </section>
      <section
        className={`feature-section feature-blue bg-[#2665D6] grid ${Anybody.className}`}
      >
        <div className="hero-art flex items-center justify-centre flex-col -mt-32 gap-7">
          <Image
            className="hero-art-image rounded-4xl"
            src="/home3.avif"
            alt="homepage image"
            loading="eager"
            width={600}
            height={300}
          />
        </div>
        <div className="feature-content flex flex-col">
          <p className="feature-title text-[#d2e823] font-bold">
            Create and customize your Linktree in minutes
          </p>
          <p className="feature-description text-white text-xl my-4">
            Connect all your content across social media, websites, stores and
            more in one link in bio. Customize every detail or let Linktree
            automatically enhance it to match your brand and drive more clicks.
          </p>
          <button
            onClick={() => createTree()}
            className="feature-button bg-[#d2e823] text-lg rounded-full px-6 py-4 cursor-pointer font-semibold text-black hover:-translate-y-px"
          >
            Get started for free
          </button>
        </div>
      </section>
      <section className="feature-section feature-burgundy bg-[#780016] grid">
        <div className="feature-content flex justify-center flex-col">
          <p className="feature-title text-[#e9c0e9] font-bold">
            Share your Linktree anywhere you like!
          </p>
          <p className="feature-description text-white text-xl my-4">
            Add your unique Linktree URL to all the platforms and places you
            find your audience. Then use your QR code to drive your offline
            traffic back to your link in bio.
          </p>
          <button
            onClick={() => createTree()}
            className="feature-button bg-[#e9c0e9] text-lg rounded-full px-6 py-4 cursor-pointer font-semibold text-black hover:-translate-y-px"
          >
            Get started for free
          </button>
        </div>
        <div className="hero-art flex items-center justify-centre flex-col gap-7">
          <Image
            className="hero-art-image rounded-4xl"
            src="/home4.png"
            alt="homepage image"
            loading="eager"
            width={600}
            height={300}
          />
        </div>
      </section>
      <section className="feature-section feature-green bg-[#e8efd6] grid">
        <div className="hero-art flex items-center justify-centre flex-col gap-7">
          <Image
            className="hero-art-image rounded-4xl"
            src="/home5.avif"
            alt="homepage image"
            loading="eager"
            width={600}
            height={300}
          />
        </div>
        <div className="feature-content flex justify-center flex-col">
          <p className="feature-title text-black font-bold">
            Analyze your audience and keep them engaged
          </p>
          <p className="feature-description text-black text-xl my-4 font-bold">
            Track your engagement over time, monitor revenue and learn what’s
            converting your audience. Make informed updates on the fly to keep
            them coming back.
          </p>
          <button
            onClick={() => createTree()}
            className="feature-button bg-[#e9c0e9] text-lg rounded-full px-6 py-4 cursor-pointer font-semibold text-black hover:-translate-y-px"
          >
            Get started for free
          </button>
        </div>
      </section>
      <section className="w-full min-h-screen bg-[#f3f3f1] px-6 mt-30 overflow-hidden">
        <h1 className="text-center text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight">
          The only link in bio trusted by 70M+
          <span className="block text-blue-500">musicians</span>
        </h1>
        <div className="w-full overflow-hidden mt-10">
          <div className="flex w-max animate-scroll items-center gap-4">
            {/* First set */}
            <Image
              className="rounded-4xl"
              src="/comedycentral.avif"
              alt="Comedy Central"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/funkynutmeg.avif"
              alt="Funky Nutmeg"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/hbo.avif"
              alt="HBO"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/laclippers.avif"
              alt="LA Clippers"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/pharrell.avif"
              alt="Pharrell"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/selenagomez.avif"
              alt="Selena Gomez"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/tonyhawk.avif"
              alt="Tony Hawk"
              loading="eager"
              width={300}
              height={300}
            />

            {/* Duplicate set */}
            <Image
              className="rounded-4xl"
              src="/comedycentral.avif"
              alt="Comedy Central"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/funkynutmeg.avif"
              alt="Funky Nutmeg"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/hbo.avif"
              alt="HBO"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              src="/laclippers.avif"
              alt="LA Clippers"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/pharrell.avif"
              alt="Pharrell"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/selenagomez.avif"
              alt="Selena Gomez"
              loading="eager"
              width={300}
              height={300}
            />
            <Image
              className="rounded-4xl"
              src="/tonyhawk.avif"
              alt="Tony Hawk"
              loading="eager"
              width={300}
              height={300}
            />
          </div>
        </div>
        <div className="hero-art grid grid-cols-1 mt-25 lg:grid-cols-2 gap-4 m-10">
          {/* Left Column */}
          <div className="flex flex-col gap-5">
            {/* Pink Card */}
            <div className="bg-[#e9c0e9] rounded-4xl overflow-hidden flex flex-col gap-20 p-5">
              <Image
                className="hero-art-image w-full h-auto mx-auto"
                src="/all-your-things-1.avif"
                alt="Content sharing preview"
                loading="eager"
                width={600}
                height={600}
              />

              <p className="text-3xl font-bold px-7 pb-8">
                Share every type of <br></br>content in limitless ways
              </p>
            </div>

            {/* Lime Card */}
            <div className="bg-[#d2e823] rounded-4xl overflow-hidden flex flex-col gap-10 p-5">
              <Image
                className="hero-art-image w-full h-auto mx-auto"
                src="/products-1.avif"
                alt="Product cards preview"
                loading="eager"
                width={600}
                height={600}
              />
              <p className="text-3xl font-bold px-7 pb-8">
                Sell products, collect payments <br></br>and make monetization simple
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="bg-[#2665D6] rounded-4xl overflow-hidden flex flex-col gap-22 px-5">
            <Image
              className=" mx-auto"
              src="/group1597882005.avif"
              alt="Profile and engagement preview"
              loading="eager"
              width={500}
              height={500}
            />
            <p className="text-white text-3xl font-bold px-7 pb-8">
              Grow, own and engage <br></br>your audience across all channels
              </p>
          </div>
        </div>
      </section>
    </main>
  );
}
