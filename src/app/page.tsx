import Image from "next/image";
import Link from "next/link";
import {
  Download,
  PhoneCall,
  Video,
  Sparkles,
  Globe2,
  ShieldCheck,
  Users,
  HeartHandshake,
  ArrowRight,
  Check,
} from "lucide-react";
import {
  APP_RELEASE,
  SUPPORTED_LANGUAGES,
  FAQ_ITEMS,
  SITE_URL,
} from "@/lib/site";
import { ScreenshotShowcase } from "@/components/ScreenshotShowcase";
import { ComparisonTable } from "@/components/ComparisonTable";
import { InstallSteps } from "@/components/InstallSteps";
import { ApkQrCard } from "@/components/ApkQrCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";

const FEATURES = [
  {
    icon: PhoneCall,
    title: "100% Free HD Voice & Video Calls",
    description:
      "Call any matched user with crystal-clear audio and video. Zero coins, zero per-minute charges, and no VIP paywalls.",
    accent: "bg-emerald-50 text-emerald-600 border-emerald-200",
  },
  {
    icon: Sparkles,
    title: "Gender-Matched Partner Search",
    description:
      "Choose your preference and find a gender-matched partner in seconds — included free without needing paid subscriptions.",
    accent: "bg-pink-50 text-[#B81D5B] border-pink-200",
  },
  {
    icon: Globe2,
    title: "7 Indian Language Filters",
    description:
      "Speak comfortably by selecting English, Hindi, Tamil, Telugu, Malayalam, Kannada, or Marathi on your profile.",
    accent: "bg-purple-50 text-[#6B21A8] border-purple-200",
  },
  {
    icon: ShieldCheck,
    title: "100% Free Illustrated Avatars",
    description:
      "Stay completely anonymous with free Boy & Girl cartoon avatars. Chat first over text and turn on voice or video only when ready.",
    accent: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    icon: HeartHandshake,
    title: "Live Reactions & Interest Tags",
    description:
      "See shared language and interest tags like Food right on the call screen and send instant waves, roses, and hearts.",
    accent: "bg-rose-50 text-rose-600 border-rose-200",
  },
  {
    icon: Users,
    title: "Save Matches to My Friends",
    description:
      "Had a great vibe? Add them to My Friends and reconnect anytime with instant free messaging and calling.",
    accent: "bg-indigo-50 text-indigo-600 border-indigo-200",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />

      {/* Hero Section */}
      <section className="gradient-hero-bg relative overflow-hidden border-b border-pink-100/70 pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="animate-fade-up inline-flex flex-wrap items-center gap-2 rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm">
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                HD • FREE CALLS
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-[#B81D5B]">
                Direct Official APK • Not on Play Store
              </span>
            </div>

            <h1
              style={{ animationDelay: "80ms" }}
              className="animate-fade-up mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl lg:leading-[1.07]"
            >
              Free Voice &amp; Video Calls.{" "}
              <span className="bg-gradient-to-r from-[#FF4479] via-[#C0266A] to-[#6B21A8] bg-clip-text text-transparent">
                Zero Coins.
              </span>{" "}
              Real Vibes.
            </h1>

            <p
              style={{ animationDelay: "150ms" }}
              className="animate-fade-up mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Meet new friends anonymously on{" "}
              <strong className="font-bold text-slate-900">VibeMatch</strong>.
              Pick a 100% free avatar, match by gender and language, and enjoy
              unlimited <strong className="font-bold text-slate-900">free HD calls</strong>{" "}
              without the coins or VIP paywalls found on other calling apps.
            </p>

            <div
              style={{ animationDelay: "220ms" }}
              className="animate-fade-up mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href={APP_RELEASE.downloadApiPath}
                className="cta-shine inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF4479] to-[#B81D5B] px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-pink-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-pink-500/35"
              >
                <Download className="h-5 w-5" />
                <span>Download Official APK (Free)</span>
              </a>
              <Link
                href="/compare"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-200 bg-white px-6 py-4 text-base font-bold text-[#4C1D57] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-300 hover:bg-pink-50/40"
              >
                <span>Compare vs Other Apps</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" />
                Version {APP_RELEASE.version} ({APP_RELEASE.fileSize})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" />
                {APP_RELEASE.minAndroid}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600" />
                No Play Store Account Needed
              </span>
              <Link
                href="/download"
                className="font-bold text-[#B81D5B] underline decoration-pink-300 underline-offset-4 hover:text-[#FF4479]"
              >
                Release details &amp; install steps
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                Languages:
              </span>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-purple-100 bg-white px-3 py-1 text-xs font-bold text-[#6B21A8] shadow-xs"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Right side Dual Phone Showcase */}
          <div className="relative flex justify-center lg:col-span-5">
            <div className="relative flex items-center justify-center">
              <div className="animate-blob-pulse absolute -inset-8 rounded-full bg-gradient-to-tr from-pink-400/25 via-purple-400/20 to-emerald-300/20 blur-3xl" />

              {/* Back Phone (Home Screen) */}
              <div className="animate-float-alt relative -mr-10 hidden w-[205px] overflow-hidden rounded-[2.2rem] border-[6px] border-slate-800 bg-white opacity-95 shadow-2xl transition-transform duration-500 hover:z-20 hover:scale-[1.03] sm:block">
                <div className="relative aspect-[9/19.2] w-full">
                  <Image
                    src="/screenshots/home-screen.png"
                    alt="VibeMatch anonymous home dashboard"
                    fill
                    sizes="205px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Front Phone (HD FREE Live Call Screen) */}
              <div className="animate-float-front relative z-10 w-[250px] overflow-hidden rounded-[2.6rem] border-[8px] border-slate-900 bg-white shadow-2xl shadow-purple-950/25 transition-transform duration-500 hover:scale-[1.02] sm:w-[265px]">
                <div className="relative aspect-[9/19.2] w-full">
                  <Image
                    src="/screenshots/call-screen.png"
                    alt="VibeMatch free HD voice and video call screen"
                    fill
                    sizes="265px"
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Floating Live Reactions */}
              <div className="animate-float-delayed absolute -right-2 top-8 z-20 hidden flex-col gap-2 sm:flex">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-pink-100 bg-white/95 text-lg shadow-lg backdrop-blur-xs">
                  💖
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-pink-100 bg-white/95 text-lg shadow-lg backdrop-blur-xs">
                  👋
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-pink-100 bg-white/95 text-lg shadow-lg backdrop-blur-xs">
                  🌹
                </span>
              </div>

              {/* Floating Call Pill */}
              <div className="animate-float-slow absolute -bottom-4 left-2 z-20 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-sm sm:-left-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Video className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Unlimited Free Calls
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700">
                    HD Audio &amp; Video • ₹0
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why VibeMatch Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-pink-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#B81D5B]">
            Built For Real Conversations
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Everything You Need to Match, Chat &amp; Call Free
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Designed for fast, anonymous friendships without forcing real photos
            or charging coins just to say hello.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Reveal key={feat.title} delay={idx * 70}>
                <article className="group h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-xl hover:shadow-pink-500/10">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${feat.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feat.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Interactive Real App Screenshots */}
      <section
        id="screenshots"
        className="overflow-hidden border-y border-pink-100/70 bg-[#FAF7FC] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="rounded-full bg-purple-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#6B21A8]">
              Inside The App
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Explore Every Screen Before You Download
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Tap any card below to preview the real VibeMatch Android app
              screens — from anonymous avatar setup to live HD free calls.
            </p>
          </div>
          <Reveal>
            <ScreenshotShowcase />
          </Reveal>
        </div>
      </section>

      {/* VibeMatch vs Other Apps Comparison */}
      <section id="comparison" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="rounded-full bg-pink-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#B81D5B]">
              Honest App Comparison
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              VibeMatch vs Other Calling Apps: Why Users Switch
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Looking for a free chat &amp; calling app with regional Indian
              languages, privacy avatars, and zero coin paywalls? Compare
              VibeMatch side by side.
            </p>
          </div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50/70 px-5 py-2.5 text-sm font-bold text-[#B81D5B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-100"
          >
            <span>Read Full Comparison</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Reveal className="mt-10">
          <ComparisonTable />
        </Reveal>
      </section>

      {/* Direct APK Installation Guide */}
      <section
        id="install-guide"
        className="border-y border-pink-100/70 bg-gradient-to-b from-[#FFF9FB] to-white py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              Direct Website Download
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              How to Install VibeMatch APK in 30 Seconds
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Since VibeMatch is not hosted on Google Play Store, you get the
              official, ad-light APK straight from {SITE_URL.replace(/^https?:\/\//, "")}.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <InstallSteps />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={100}>
              <ApkQrCard compact />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-purple-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#6B21A8]">
            Got Questions?
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>
        <Reveal>
          <FaqAccordion />
        </Reveal>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <Reveal>
          <div className="gradient-brand relative overflow-hidden rounded-[2.25rem] px-6 py-12 text-center text-white shadow-2xl shadow-pink-500/20 sm:px-12 sm:py-16">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Ready for Unlimited Free Calls on VibeMatch?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-pink-50/90">
              Download the official Android APK directly from our website today.
              No Play Store required, no coins, and free avatars included.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <a
                href={APP_RELEASE.downloadApiPath}
                className="cta-shine inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-extrabold text-[#B81D5B] shadow-lg transition-transform duration-300 hover:scale-[1.03]"
              >
                <Download className="h-5 w-5" />
                <span>Download {APP_RELEASE.fileName}</span>
              </a>
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <span>APK Details &amp; Checksum</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
