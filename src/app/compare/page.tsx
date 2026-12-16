import type { Metadata } from "next";
import Link from "next/link";
import { Download, CheckCircle2, ArrowLeft, Sparkles } from "lucide-react";
import { APP_RELEASE, SITE_URL, SUPPORTED_LANGUAGES } from "@/lib/site";
import { ComparisonTable } from "@/components/ComparisonTable";
import { JsonLd } from "@/components/JsonLd";
import { AuroraText } from "@/components/ui/aurora-text";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BlurFade } from "@/components/ui/blur-fade";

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
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 transition-colors hover:text-[#B8FF3B]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to VibeMatch Home</span>
      </Link>

      <header className="mt-6">
        <BlurFade>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/30 bg-pink-500/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Receipt Check • App Comparison</span>
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
            VibeMatch vs Other Calling Apps:{" "}
            <AuroraText colors={["#FF3B7F", "#C084FC", "#B8FF3B"]}>
              Why Users Switch
            </AuroraText>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Most random chat and calling apps lock basic features behind coins or
            VIP subscriptions. VibeMatch is built from the ground up to keep{" "}
            <strong className="text-white">
              HD voice &amp; video calls 100% free
            </strong>
            , protect your privacy with{" "}
            <strong className="text-white">free avatars</strong>, and match you by{" "}
            <strong className="text-[#B8FF3B]">
              gender and Indian languages
            </strong>{" "}
            without Play Store paywalls.
          </p>
        </BlurFade>
      </header>

      <section className="mt-10">
        <ComparisonTable />
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <MagicCard
          gradientFrom="#FF3B7F"
          gradientTo="#B8FF3B"
          gradientColor="rgba(184, 255, 59, 0.14)"
          className="rounded-3xl"
        >
          <article className="p-7">
            <h2 className="text-xl font-extrabold text-white">
              1. Truly Free Calls Without Coin Pressure
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Many stranger chat apps offer text matching for free but gate gender
              filters, longer calls, or VIP perks behind paid passes or coins.
              VibeMatch marks every call with{" "}
              <span className="font-bold text-[#B8FF3B]">HD • FREE</span> — you
              can text first, switch to a voice call, or turn on video anytime
              without paying per minute.
            </p>
          </article>
        </MagicCard>

        <MagicCard
          gradientFrom="#FF3B7F"
          gradientTo="#8B5CF6"
          gradientColor="rgba(255, 59, 127, 0.15)"
          className="rounded-3xl"
        >
          <article className="p-7">
            <h2 className="text-xl font-extrabold text-white">
              2. Privacy-First Avatars &amp; Text Icebreakers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Instead of throwing you immediately onto a live webcam feed like
              traditional cam-to-cam apps, VibeMatch lets you join as an{" "}
              <strong className="text-white">Anonymous user</strong> with 100%
              free Boy &amp; Girl avatars. Chat safely first, then tap the Voice
              or Video button when you both vibe.
            </p>
          </article>
        </MagicCard>

        <MagicCard
          gradientFrom="#8B5CF6"
          gradientTo="#22D3EE"
          gradientColor="rgba(139, 92, 246, 0.15)"
          className="rounded-3xl"
        >
          <article className="p-7">
            <h2 className="text-xl font-extrabold text-white">
              3. Built for Indian &amp; English Speakers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Pick the exact languages you speak right in your profile:{" "}
              {SUPPORTED_LANGUAGES.join(", ")}. You connect with people you can
              actually talk to comfortably instead of constantly skipping random
              rooms.
            </p>
          </article>
        </MagicCard>

        <MagicCard
          gradientFrom="#22D3EE"
          gradientTo="#B8FF3B"
          gradientColor="rgba(34, 211, 238, 0.14)"
          className="rounded-3xl"
        >
          <article className="p-7">
            <h2 className="text-xl font-extrabold text-white">
              4. Direct Official Website APK (Zero Store Middleman)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              VibeMatch is intentionally hosted directly on our official website
              instead of Google Play Store. That means faster feature updates and
              zero app-store billing cuts passed onto users.
            </p>
          </article>
        </MagicCard>
      </section>

      <section className="mt-14 rounded-[2rem] border border-[#B8FF3B]/30 bg-gradient-to-br from-[#B8FF3B]/15 via-[#151029] to-pink-500/15 p-8 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#B8FF3B]">
              <CheckCircle2 className="h-5 w-5" />
              <span>Ready to Try VibeMatch Free?</span>
            </div>
            <h2 className="mt-2 text-2xl font-black text-white">
              Switch to Free HD Voice &amp; Video Calls Today
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Download {APP_RELEASE.fileName} ({APP_RELEASE.fileSize}) directly
              from our official website.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ShimmerButton
              href={APP_RELEASE.downloadApiPath}
              background="linear-gradient(135deg, #FF3B7F 0%, #9333EA 100%)"
              shimmerColor="#B8FF3B"
              className="gap-2 px-6 py-3.5 text-sm font-extrabold shadow-lg hover:scale-[1.03]"
            >
              <Download className="h-4 w-4" />
              <span>Download APK Free</span>
            </ShimmerButton>
            <Link
              href="/download"
              className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/10"
            >
              Install Guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
