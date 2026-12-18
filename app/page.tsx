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
        className={`feature-section bg-[#2665D6] grid ${Anybody.className}`}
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
      <section className="feature-section bg-[#780016] grid">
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
      <section className="feature-section bg-[#e8efd6] grid">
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
      <section className="bg-[#f3f3f1] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-7xl">
              The only link in bio trusted by 70M+
              <span className="mt-2 block text-blue-600">musicians</span>
            </h2>
          </header>

          <div className="mt-12" aria-label="Creators and brands on Linktree">
            <div
              className="flex w-max animate-scroll items-center gap-4"
              aria-hidden="true"
            >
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

              {/* Repeat the images to keep the marquee seamless. */}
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

          <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="flex flex-col gap-5">
              <article className="flex flex-col overflow-hidden rounded-4xl bg-[#e9c0e9] p-5 sm:p-8">
                <Image
                  className="mx-auto h-auto w-full rounded-2xl object-cover"
                  src="/all-your-things-1.avif"
                  alt="Content sharing preview"
                  width={600}
                  height={600}
                />
                <p className="px-2 pb-2 pt-8 text-2xl font-bold leading-tight sm:px-3 sm:text-3xl">
                  Share every type of content in limitless ways
                </p>
              </article>

              <article className="flex flex-col overflow-hidden rounded-4xl bg-[#d2e823] p-5 sm:p-8">
                <Image
                  className="mx-auto h-auto w-full rounded-2xl object-cover"
                  src="/products-1.avif"
                  alt="Product cards preview"
                  width={600}
                  height={600}
                />
                <p className="px-2 pb-2 pt-8 text-2xl font-bold leading-tight sm:px-3 sm:text-3xl">
                  Sell products, collect payments and make monetization simple
                </p>
              </article>
            </div>

            <article className="flex flex-col overflow-hidden rounded-4xl bg-[#061492] p-5 sm:p-8">
              <Image
                className="mx-auto mt-2 rounded-2xl object-contain"
                src="/group1597882005.avif"
                alt="Profile and engagement preview"
                width={400}
                height={400}
              />
              <p className="px-2 mt-24 text-2xl font-bold leading-tight text-white sm:px-3 sm:text-3xl">
                Grow, own and engage your audience across all channels
              </p>
            </article>
          </div>

          <div className="mx-auto mt-20 max-w-3xl text-center sm:mt-28">
            <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
              The fast, friendly and powerful link in bio tool.
            </h3>
            <button
              onClick={() => createTree()}
              className="mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#d2e823] px-8 text-lg font-semibold text-[#183c12] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254F1A]"
            >
              Explore all plans
            </button>
          </div>
          <h3 className="text-center text-3xl font-extrabold tracking-tight mt-35 text-gray-900 sm:text-5xl">
            As featured in
          </h3>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-6">
            <div className="flex h-20 items-center justify-center rounded-4xl bg-white px-6 sm:col-span-2">
              <Image
                src="/forbes.avif"
                alt="Forbes"
                width={120}
                height={50}
                className="object-contain"
              />
            </div>

            <div className="flex h-20 items-center justify-center rounded-4xl bg-white px-6 sm:col-span-2">
              <Image
                src="/fortune.avif"
                alt="Fortune"
                width={120}
                height={50}
                className="object-contain"
              />
            </div>

            <div className="flex h-20 items-center justify-center rounded-4xl bg-white px-6 sm:col-span-2">
              <Image
                src="/insider.avif"
                alt="Insider"
                width={120}
                height={50}
                className="object-contain"
              />
            </div>

            <div className="flex h-20 items-center justify-center rounded-4xl bg-white px-6 sm:col-start-2 sm:col-span-2">
              <Image
                src="/mashable.avif"
                alt="Mashable"
                width={120}
                height={50}
                className="object-contain"
              />
            </div>

            <div className="flex h-20 items-center justify-center rounded-4xl bg-white px-6 sm:col-start-4 sm:col-span-2">
              <Image
                src="/techcrunch.avif"
                alt="TechCrunch"
                width={120}
                height={50}
                className="object-contain"
              />
            </div>
          </div>
          <Image
            className="mx-auto mt-16 h-auto w-full max-w-3xl rounded-4xl object-cover sm:mt-20"
            src="/riley-lemon.avif"
            alt="Riley Lemon"
            width={700}
            height={700}
          />
          <p className="text-center mt-20 text-6xl font-bold">
            “Linktree simplifies the <br></br>process for creators to share
            <br></br> multiple parts of themselves <br></br>in one inclusive
            link.”
          </p>
          <p className="text-center mt-10 text-xl text-gray-500 font-bold">
            Riley Lemon,
          </p>
          <p className="text-center text-xl text-gray-500 font-bold">
            Youtuber, Content Creator
          </p>
          <div className="flex justify-center items-center gap-4 mt-15">
            <button
              type="button"
              aria-label="Previous testimonial"
              className="inline-flex size-12 items-center justify-center rounded-xl cursor-pointer border hover:-translate-y-px hover:opacity-80"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="size-5 rotate-180"
              >
                <path d="M5 12h14M13 5l7 7-7 7"></path>
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              className="inline-flex size-12 items-center justify-center rounded-xl cursor-pointer border hover:-translate-y-px hover:opacity-80"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="size-5"
              >
                <path d="M5 12h14M13 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </section>
      <section className="bg-[#780016] mx-auto p-40">
        <p className="text-center font-extrabold text-[#e9c0e9] text-6xl">
          Questions? Answered
        </p>
        <div className="flex flex-col items-center justify-center mt-10">
          <div className="flex bg-[#52000f] items-center justify-between gap-4 rounded-4xl px-10 py-4 m-3 cursor-pointer text-[#e9c0e9] w-250 h-30">
            <span className="text-xl font-bold hover:text-[#d4b0d4]">
              Is Linktree the original link in bio tool?
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="size-6 shrink-0 transition-transform duration-200 group-data-expanded:rotate-180 motion-reduce:transition-none"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <div className="flex bg-[#52000f] items-center justify-between gap-4 rounded-4xl px-10 py-4 m-3 cursor-pointer text-[#e9c0e9] w-250 h-30 hover:">
            <span className="text-xl font-bold hover:text-[#d4b0d4]">
              Can you get paid and sell things from a Linktree?
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="size-6 shrink-0 transition-transform duration-200 group-data-expanded:rotate-180 motion-reduce:transition-none"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <div className="flex bg-[#52000f] items-center justify-between gap-4 rounded-4xl px-10 py-4 m-3 cursor-pointer text-[#e9c0e9] w-250 h-30">
            <span className="text-xl font-bold hover:text-[#d4b0d4]">
              Is Linktree safe to use on all of my social media profiles?
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="size-6 shrink-0 transition-transform duration-200 group-data-expanded:rotate-180 motion-reduce:transition-none"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <div className="flex bg-[#52000f] items-center justify-between gap-4 rounded-4xl px-10 py-4 m-3 cursor-pointer text-[#e9c0e9] w-250 h-30">
            <span className="text-xl font-bold hover:text-[#d4b0d4]">
              What makes Linktree better than the other link in bio options?
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="size-6 shrink-0 transition-transform duration-200 group-data-expanded:rotate-180 motion-reduce:transition-none"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <div className="flex bg-[#52000f] items-center justify-between gap-4 rounded-4xl px-10 py-4 m-3 cursor-pointer text-[#e9c0e9] w-250 h-30">
            <span className="text-xl font-bold hover:text-[#d4b0d4]">
              How can I drive more traffic to and through my Linktree?
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="size-6 shrink-0 transition-transform duration-200 group-data-expanded:rotate-180 motion-reduce:transition-none"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <div className="flex bg-[#52000f] items-center justify-between gap-4 rounded-4xl px-10 py-4 m-3 cursor-pointer text-[#e9c0e9] w-250 h-30">
            <span className="text-xl font-bold hover:text-[#d4b0d4]">
              How many links should I have on my Linktree?
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="size-6 shrink-0 transition-transform duration-200 group-data-expanded:rotate-180 motion-reduce:transition-none"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <div className="flex bg-[#52000f] items-center justify-between gap-4 rounded-4xl px-10 py-4 m-3 cursor-pointer text-[#e9c0e9] w-250 h-30">
            <span className="text-xl font-bold hover:text-[#d4b0d4]">
              Do I need a website to use Linktree?
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="size-6 shrink-0 transition-transform duration-200 group-data-expanded:rotate-180 motion-reduce:transition-none"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <div className="flex bg-[#52000f] items-center justify-between gap-4 rounded-4xl px-10 py-4 m-3 cursor-pointer text-[#e9c0e9] w-250 h-30">
            <span className="text-xl font-bold hover:text-[#d4b0d4]">
              Where can I download the app?
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="size-6 shrink-0 transition-transform duration-200 group-data-expanded:rotate-180 motion-reduce:transition-none"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
      </section>
    </main>
  );
}
