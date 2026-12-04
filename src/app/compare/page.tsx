import type { Metadata } from "next";
import Link from "next/link";
import { Download, CheckCircle2, ArrowLeft, Sparkles } from "lucide-react";
import { APP_RELEASE, SITE_URL, SUPPORTED_LANGUAGES } from "@/lib/site";
import { ComparisonTable } from "@/components/ComparisonTable";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "VibeMatch vs Other Calling Apps — Free Voice & Video Calls Without Coins",
  description:
    "Compare VibeMatch vs other stranger chat and calling apps. Discover why VibeMatch offers 100% free HD voice & video calls, free avatars, gender-matched search, and 7 Indian languages via direct APK.",
  keywords: [
    "VibeMatch comparison",
    "free voice and video call app without coins",
    "best free anonymous calling app",
    "VibeMatch vs other chat apps",
    "free stranger voice call Android APK",
  ],
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    title: "VibeMatch vs Other Calling Apps — 100% Free Calls Without Coins",
    description:
      "Side-by-side comparison of VibeMatch and other calling apps across free voice/video calls, gender matching, avatars, regional languages, and direct APK availability.",
    url: `${SITE_URL}/compare`,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Compare Apps",
      item: `${SITE_URL}/compare`,
    },
  ],
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={breadcrumbJsonLd} />

      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-[#B81D5B]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to VibeMatch Home</span>
      </Link>

      <header className="animate-fade-up mt-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#B81D5B]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Detailed App Comparison</span>
        </span>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
          VibeMatch vs Other Calling Apps: What Makes VibeMatch Different?
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Most random chat and calling apps lock basic features behind coins or
          VIP subscriptions. VibeMatch is built from the ground up to keep{" "}
          <strong className="text-slate-900">
            HD voice &amp; video calls 100% free
          </strong>
          , protect your privacy with{" "}
          <strong className="text-slate-900">free avatars</strong>, and match
          you by <strong className="text-slate-900">gender and Indian languages</strong>{" "}
          without Play Store paywalls.
        </p>
      </header>

      <section className="mt-10">
        <ComparisonTable />
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-pink-100 bg-white p-7 shadow-sm">
          <h2 className="text-xl font-extrabold text-slate-900">
            1. Truly Free Calls Without Coin Pressure
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Many stranger chat apps offer text matching for free but gate gender
            filters, longer calls, or VIP perks behind paid passes or coins.
            VibeMatch marks every call with{" "}
            <span className="font-bold text-emerald-700">HD • FREE</span> — you
            can text first, switch to a voice call, or turn on video anytime
            without paying per minute.
          </p>
        </article>

        <article className="rounded-3xl border border-pink-100 bg-white p-7 shadow-sm">
          <h2 className="text-xl font-extrabold text-slate-900">
            2. Privacy-First Avatars &amp; Text Icebreakers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Instead of throwing you immediately onto a live webcam feed like
            traditional cam-to-cam apps, VibeMatch lets you join as an{" "}
            <strong className="text-slate-800">Anonymous user</strong> with 100%
            free Boy &amp; Girl avatars. Chat safely first, then tap the Voice
            or Video button when you both vibe.
          </p>
        </article>

        <article className="rounded-3xl border border-pink-100 bg-white p-7 shadow-sm">
          <h2 className="text-xl font-extrabold text-slate-900">
            3. Built for Indian &amp; English Speakers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Pick the exact languages you speak right in your profile:{" "}
            {SUPPORTED_LANGUAGES.join(", ")}. You connect with people you can
            actually talk to comfortably instead of constantly skipping random
            rooms.
          </p>
        </article>

        <article className="rounded-3xl border border-pink-100 bg-white p-7 shadow-sm">
          <h2 className="text-xl font-extrabold text-slate-900">
            4. Direct Official Website APK (Zero Store Middleman)
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            VibeMatch is intentionally hosted directly on our official website
            instead of Google Play Store. That means faster feature updates and
            zero app-store billing cuts passed onto users.
          </p>
        </article>
      </section>

      <section className="mt-14 rounded-[2rem] border border-emerald-200 bg-emerald-50/70 p-8 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-extrabold text-emerald-800">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>Ready to Try VibeMatch Free?</span>
            </div>
            <h2 className="mt-2 text-2xl font-black text-slate-950">
              Switch to Free HD Voice &amp; Video Calls Today
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Download {APP_RELEASE.fileName} ({APP_RELEASE.fileSize}) directly
              from our official website.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={APP_RELEASE.downloadApiPath}
              className="cta-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF4479] to-[#B81D5B] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-pink-500/25 transition-transform duration-300 hover:scale-[1.03]"
            >
              <Download className="h-4 w-4" />
              <span>Download APK Free</span>
            </a>
            <Link
              href="/download"
              className="inline-flex items-center rounded-full border border-emerald-300 bg-white px-5 py-3.5 text-sm font-bold text-emerald-900 hover:bg-emerald-50"
            >
              Install Guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
