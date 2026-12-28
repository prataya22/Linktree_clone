import Image from "next/image";
import Link from "next/link";

const CREATOR_CARDS = [
  { src: "/comedycentral.avif", alt: "Comedy Central" },
  { src: "/funkynutmeg.avif", alt: "Funky Nutmeg" },
  { src: "/hbo.avif", alt: "HBO" },
  { src: "/laclippers.avif", alt: "LA Clippers" },
  { src: "/pharrell.avif", alt: "Pharrell" },
  { src: "/selenagomez.avif", alt: "Selena Gomez" },
  { src: "/tonyhawk.avif", alt: "Tony Hawk" },
];

const FEATURED_LOGOS = [
  { src: "/forbes.avif", alt: "Forbes", className: "sm:col-span-2" },
  { src: "/fortune.avif", alt: "Fortune", className: "sm:col-span-2" },
  { src: "/insider.avif", alt: "Insider", className: "sm:col-span-2" },
  {
    src: "/mashable.avif",
    alt: "Mashable",
    className: "sm:col-start-2 sm:col-span-2",
  },
  {
    src: "/techcrunch.avif",
    alt: "TechCrunch",
    className: "col-span-2 sm:col-start-4 sm:col-span-2",
  },
];

export default function Home() {
  return (
    <main>
        {/* Hero */}
        <section className="overflow-hidden bg-[#d2e823] px-4 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-32 lg:h-200 lg:px-[5vw] lg:pb-0 lg:pt-34">
          <div className="mx-auto grid w-full max-w-352 grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-5 sm:gap-6 lg:h-166 lg:justify-center">
              <h1 className="text-balance font-display text-[clamp(2.5rem,5.2vw,5.25rem)] font-extrabold leading-[1.03] tracking-tight text-[#254F1A]">
                A link in bio built for you.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#254F1A] sm:text-lg">
                Join 70M+ people using Linktree for their link in bio. One link
                to help you share everything you create, curate and sell from
                your Instagram, TikTok, Twitter, YouTube and other social media
                profiles.
              </p>
              <form
                action="/generate"
                method="get"
                className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <div className="flex h-13 items-center rounded-xl border-2 border-transparent bg-[#f6f7f5] transition focus-within:border-[#1e2330] focus-within:bg-white">
                  <span className="shrink-0 select-none pl-5 text-sm font-semibold text-[#676b5f] sm:text-base">
                    linktr.ee/
                  </span>
                  <input
                    id="username-header"
                    name="handle"
                    type="text"
                    aria-label="Claim your Linktree username"
                    placeholder="yourname"
                    required
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    autoComplete="off"
                    inputMode="text"
                    enterKeyHint="go"
                    className="h-full w-full min-w-0 bg-transparent text-sm font-medium text-[#1e2330] placeholder:text-[#9a9d94] focus:outline-none sm:text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="h-14 shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-[#254F1A] px-6 text-base font-semibold text-slate-50 transition hover:-translate-y-px hover:bg-[#1c3d13] sm:h-15 sm:px-7 sm:text-lg"
                >
                  Get started for free
                </button>
              </form>
            </div>

            <div className="flex flex-col items-center gap-6 lg:self-start">
              <Image
                className="h-auto w-full max-w-lg rounded-3xl sm:rounded-4xl"
                src="/home.svg"
                alt="Example Linktree creator profile"
                loading="eager"
                width={600}
                height={600}
              />
              <Image
                className="h-auto w-full max-w-lg rounded-3xl sm:rounded-4xl"
                src="/home2.svg"
                alt="Linktree customization preview"
                loading="eager"
                width={600}
                height={600}
              />
            </div>
          </div>
        </section>

        {/* Feature 1 */}
        <section className="flex items-center overflow-hidden bg-[#2665D6] px-4 py-16 sm:px-8 sm:py-20 lg:h-200 lg:px-[5vw] lg:py-0">
          <div className="mx-auto grid w-full max-w-352 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 flex justify-center lg:order-1">
              <Image
                className="max-h-140 h-auto w-auto max-w-full rounded-3xl object-contain sm:rounded-4xl"
                src="/home3.avif"
                alt="Customize your Linktree themes and layout"
                width={600}
                height={600}
              />
            </div>
            <div className="order-1 flex flex-col items-start gap-5 font-anybody lg:order-2">
              <h2 className="text-balance text-[clamp(2.5rem,3.8vw,4.2rem)] font-bold leading-[1.08] tracking-tight text-[#d2e823]">
                Create and customize your Linktree in minutes
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-white sm:text-xl">
                Connect all your content across social media, websites, stores
                and more in one link in bio. Customize every detail or let
                Linktree automatically enhance it to match your brand and drive
                more clicks.
              </p>
              <Link
                href="/generate"
                className="mt-2 inline-flex h-14 w-full items-center justify-center rounded-full bg-[#d2e823] px-7 text-base font-semibold text-black transition hover:-translate-y-px hover:bg-[#c5db17] sm:w-auto sm:text-lg"
              >
                Get started for free
              </Link>
            </div>
          </div>
        </section>

        {/* Feature 2 */}
        <section className="flex items-center overflow-hidden bg-[#780016] px-4 py-16 sm:px-8 sm:py-20 lg:h-200 lg:px-[5vw] lg:py-0">
          <div className="mx-auto grid w-full max-w-352 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start gap-5">
              <h2 className="text-balance font-display text-[clamp(2rem,3.8vw,4.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#e9c0e9]">
                Share your Linktree anywhere you like!
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-white sm:text-xl">
                Add your unique Linktree URL to all the platforms and places you
                find your audience. Then use your QR code to drive your offline
                traffic back to your link in bio.
              </p>
              <Link
                href="/generate"
                className="mt-2 inline-flex h-14 w-full items-center justify-center rounded-full bg-[#e9c0e9] px-7 text-base font-semibold text-black transition hover:-translate-y-px hover:bg-[#dfb0df] sm:w-auto sm:text-lg"
              >
                Get started for free
              </Link>
            </div>
            <div className="flex justify-center">
              <Image
                className="max-h-140 h-auto w-auto max-w-full rounded-3xl object-contain sm:rounded-4xl"
                src="/home4.png"
                alt="Share your Linktree across social platforms and QR codes"
                width={600}
                height={600}
              />
            </div>
          </div>
        </section>

        {/* Feature 3 */}
        <section className="flex items-center overflow-hidden bg-[#e8efd6] px-4 py-16 sm:px-8 sm:py-20 lg:h-200 lg:px-[5vw] lg:py-0">
          <div className="mx-auto grid w-full max-w-352 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 flex justify-center lg:order-1">
              <Image
                className="max-h-140 h-auto w-auto max-w-full rounded-3xl object-contain sm:rounded-4xl"
                src="/home5.avif"
                alt="Linktree audience analytics dashboard preview"
                width={600}
                height={600}
              />
            </div>
            <div className="order-1 flex flex-col items-start gap-5 lg:order-2">
              <h2 className="text-balance font-display text-[clamp(2rem,3.8vw,4.5rem)] font-extrabold leading-[1.08] tracking-tight text-black">
                Analyze your audience and keep them engaged
              </h2>
              <p className="max-w-xl text-base font-medium leading-relaxed text-[#1e2330] sm:text-xl">
                Track your engagement over time, monitor revenue and learn
                what&rsquo;s converting your audience. Make informed updates on
                the fly to keep them coming back.
              </p>
              <Link
                href="/generate"
                className="mt-2 inline-flex h-14 w-full items-center justify-center rounded-full bg-[#e9c0e9] px-7 text-base font-semibold text-black transition hover:-translate-y-px hover:bg-[#dfb0df] sm:w-auto sm:text-lg"
              >
                Get started for free
              </Link>
            </div>
          </div>
        </section>

        {/* Social proof, Bento, Press & Testimonial */}
        <section className="overflow-hidden bg-[#f3f3f1] py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
            <header className="mx-auto max-w-4xl text-center">
              <h2 className="text-balance font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-gray-900 sm:text-5xl">
                The only link in bio trusted by 70M+
                <span className="mt-2 block text-blue-600">musicians</span>
              </h2>
            </header>
          </div>

          <div
            className="mt-10 w-full overflow-hidden sm:mt-12"
            aria-label="Creators and brands on Linktree"
          >
            <div className="flex w-max animate-scroll">
              <div className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
                {CREATOR_CARDS.map((card) => (
                  <Image
                    key={card.src}
                    className="h-auto w-full shrink-0 rounded-3xl sm:w-64 sm:rounded-4xl lg:w-100"
                    src={card.src}
                    alt={card.alt}
                    width={400}
                    height={400}
                  />
                ))}
              </div>
              <div
                className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
                aria-hidden="true"
              >
                {CREATOR_CARDS.map((card) => (
                  <Image
                    key={`repeat-${card.src}`}
                    className="h-auto w-full shrink-0 rounded-3xl sm:w-64 sm:rounded-4xl lg:w-100"
                    src={card.src}
                    alt=""
                    width={400}
                    height={400}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
            <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:gap-5 lg:grid-cols-2">
              <div className="flex flex-col gap-4 sm:gap-5">
                <article className="flex flex-col overflow-hidden rounded-3xl bg-[#e9c0e9] p-5 sm:rounded-4xl sm:p-8">
                  <Image
                    className="mx-auto h-auto w-full rounded-2xl object-cover"
                    src="/all-your-things-1.avif"
                    alt="Content sharing preview"
                    width={600}
                    height={600}
                  />
                  <h3 className="px-1 pb-2 pt-6 text-xl font-bold leading-tight text-[#1e2330] sm:px-3 sm:pt-8 sm:text-3xl">
                    Share every type of content in limitless ways
                  </h3>
                </article>

                <article className="flex flex-col overflow-hidden rounded-3xl bg-[#d2e823] p-5 sm:rounded-4xl sm:p-8">
                  <Image
                    className="mx-auto h-auto w-full rounded-2xl object-cover"
                    src="/products-1.avif"
                    alt="Product cards preview"
                    width={600}
                    height={600}
                  />
                  <h3 className="px-1 pb-2 pt-6 text-xl font-bold leading-tight text-[#1e2330] sm:px-3 sm:pt-8 sm:text-3xl">
                    Sell products, collect payments and make monetization simple
                  </h3>
                </article>
              </div>

              <article className="flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#061492] p-5 sm:gap-10 sm:rounded-4xl sm:p-8">
                <Image
                  className="mx-auto mt-2 h-auto w-full max-w-xs rounded-2xl object-contain sm:max-w-sm"
                  src="/group1597882005.avif"
                  alt="Profile and engagement preview"
                  width={400}
                  height={400}
                />
                <h3 className="px-1 pb-2 text-xl font-bold leading-tight text-white sm:px-3 sm:text-3xl">
                  Grow, own and engage your audience across all channels
                </h3>
              </article>
            </div>

            <div className="mx-auto mt-16 max-w-3xl text-center sm:mt-28">
              <h3 className="text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
                The fast, friendly and powerful link in bio tool.
              </h3>
              <Link
                href="/generate"
                className="mt-7 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#d2e823] px-8 text-base font-semibold text-[#183c12] transition hover:-translate-y-0.5 hover:bg-[#c5db17] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254F1A] sm:mt-8 sm:w-auto sm:text-lg"
              >
                Explore all plans
              </Link>
            </div>

            <h3 className="mt-16 text-center font-display text-3xl font-extrabold tracking-tight text-gray-900 sm:mt-28 sm:text-5xl">
              As featured in
            </h3>
            <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-6">
              {FEATURED_LOGOS.map((logo) => (
                <div
                  key={logo.alt}
                  className={`flex h-16 items-center justify-center rounded-3xl bg-white px-4 sm:h-20 sm:rounded-4xl sm:px-6 ${logo.className}`}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={120}
                    height={50}
                    className="h-auto max-h-8 w-auto object-contain sm:max-h-10"
                  />
                </div>
              ))}
            </div>

            <figure className="mx-auto mt-14 max-w-4xl text-center sm:mt-24">
              <Image
                className="mx-auto h-auto w-full max-w-3xl rounded-3xl object-cover sm:rounded-4xl"
                src="/riley-lemon.avif"
                alt="Riley Lemon"
                width={700}
                height={700}
              />
              <blockquote className="mx-auto mt-10 max-w-3xl text-balance font-display text-2xl font-extrabold leading-snug tracking-tight text-[#1e2330] sm:mt-16 sm:text-4xl sm:leading-tight lg:text-5xl">
                &ldquo;Linktree simplifies the process for creators to share
                multiple parts of themselves in one inclusive link.&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-base font-semibold text-gray-500 sm:mt-8 sm:text-xl">
                <cite className="block not-italic text-gray-700">
                  Riley Lemon,
                </cite>
                <span>Youtuber, Content Creator</span>
              </figcaption>
            </figure>

            <div className="mt-8 flex items-center justify-center gap-4 sm:mt-10">
              <button
                type="button"
                aria-label="Previous testimonial"
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-xl border border-gray-400 text-[#1e2330] transition hover:-translate-y-px hover:border-gray-900"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5 rotate-180"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-xl border border-gray-400 text-[#1e2330] transition hover:-translate-y-px hover:border-gray-900"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </section>
    </main>
  );
}
