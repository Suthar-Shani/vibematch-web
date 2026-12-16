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
  Zap,
} from "lucide-react";
import {
  APP_RELEASE,
  SUPPORTED_LANGUAGES,
  FAQ_ITEMS,
  SITE_URL,
} from "@/lib/site";
import { VibePicker } from "@/components/VibePicker";
import { ScreenshotShowcase } from "@/components/ScreenshotShowcase";
import { ComparisonTable } from "@/components/ComparisonTable";
import { InstallSteps } from "@/components/InstallSteps";
import { ApkQrCard } from "@/components/ApkQrCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { Particles } from "@/components/ui/particles";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { AuroraText } from "@/components/ui/aurora-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Marquee } from "@/components/ui/marquee";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";

const MARQUEE_CHIPS = [
  "ZERO COINS EVER",
  "HD VOICE & VIDEO FREE",
  "FREE ANIME AVATARS",
  "GENDER MATCH UNLOCKED",
  "7 INDIAN LANGUAGES",
  "TEXT FIRST, CALL LATER",
  "NOT ON PLAY STORE",
  "DIRECT SAFE APK",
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

      {/* Hero Section with Magic UI Particles, AnimatedShinyText, AuroraText & ShimmerButton */}
      <section className="gradient-hero-bg bg-cyber-grid relative overflow-hidden border-b border-white/10 pb-20 pt-10 sm:pt-14 lg:pb-28 lg:pt-18">
        <Particles
          className="absolute inset-0 z-0"
          quantity={65}
          ease={75}
          size={0.75}
          color="#FF4D8D"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BlurFade delay={0.04}>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold backdrop-blur-md">
                <span className="inline-flex items-center gap-1.5 text-[#B8FF3B]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8FF3B] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B8FF3B]" />
                  </span>
                  HD • FREE CALLS
                </span>
                <span className="text-white/20">|</span>
                <AnimatedShinyText className="mx-0 max-w-none text-xs font-bold text-pink-200/90 dark:text-pink-200/90">
                  Direct Official APK • Not on Play Store
                </AnimatedShinyText>
              </div>
            </BlurFade>

            <BlurFade delay={0.1}>
              <h1 className="mt-6 text-4xl font-black tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.3rem] lg:leading-[1.02]">
                No Coins.
                <br />
                <AuroraText
                  colors={["#FF3B7F", "#C084FC", "#B8FF3B", "#22D3EE"]}
                  speed={1.25}
                >
                  Just Real Vibes.
                </AuroraText>
              </h1>
            </BlurFade>

            <BlurFade delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Ditch coin traps and awkward random cams. On{" "}
                <strong className="font-extrabold text-white">VibeMatch</strong>
                , pick a 100% free anime avatar, match by{" "}
                <strong className="font-bold text-white">
                  gender &amp; language
                </strong>
                , and jump on{" "}
                <strong className="font-bold text-[#B8FF3B]">
                  unlimited free HD voice &amp; video calls
                </strong>
                .
              </p>
            </BlurFade>

            <BlurFade delay={0.22}>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <ShimmerButton
                  href={APP_RELEASE.downloadApiPath}
                  background="linear-gradient(135deg, #FF3B7F 0%, #E11D62 50%, #9333EA 100%)"
                  shimmerColor="#B8FF3B"
                  shimmerDuration="2.6s"
                  className="gap-2.5 px-7 py-4 text-base font-extrabold shadow-xl shadow-pink-500/30 hover:scale-[1.03]"
                >
                  <Download className="h-5 w-5" />
                  <span>Download Official APK (Free)</span>
                </ShimmerButton>
                <a
                  href="#vibe-picker"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-base font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8FF3B]/50 hover:bg-white/10"
                >
                  <Sparkles className="h-4 w-4 text-[#B8FF3B]" />
                  <span>Try Vibe Check</span>
                </a>
              </div>
            </BlurFade>

            {/* Magic UI NumberTicker Stats Strip */}
            <BlurFade delay={0.26}>
              <div className="mt-7 grid max-w-lg grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-md">
                <div>
                  <p className="text-xl font-black text-[#B8FF3B] sm:text-2xl">
                    ₹<NumberTicker value={0} className="text-[#B8FF3B]" />
                  </p>
                  <p className="text-[11px] font-semibold text-slate-400">
                    Coins Forever
                  </p>
                </div>
                <div className="border-l border-white/10 pl-3">
                  <p className="text-xl font-black text-white sm:text-2xl">
                    <NumberTicker value={7} className="text-white" />
                  </p>
                  <p className="text-[11px] font-semibold text-slate-400">
                    Indian Languages
                  </p>
                </div>
                <div className="border-l border-white/10 pl-3">
                  <p className="text-xl font-black text-[#FF4D8D] sm:text-2xl">
                    <NumberTicker value={100} startValue={90} className="text-[#FF4D8D]" />%
                  </p>
                  <p className="text-[11px] font-semibold text-slate-400">
                    Free HD Calls
                  </p>
                </div>
              </div>
            </BlurFade>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#B8FF3B]" />
                v{APP_RELEASE.version} ({APP_RELEASE.fileSize})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#B8FF3B]" />
                {APP_RELEASE.minAndroid}
              </span>
              <Link
                href="/compare"
                className="font-bold text-pink-300 underline decoration-pink-400/50 underline-offset-4 hover:text-white"
              >
                Compare vs other apps →
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Languages:
              </span>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-xs font-bold text-purple-200 transition-colors hover:border-[#B8FF3B]/50 hover:text-[#B8FF3B]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Right side Dual Phone Showcase with Magic UI BorderBeam */}
          <div className="relative flex justify-center lg:col-span-5">
            <div className="relative flex items-center justify-center">
              <div className="animate-blob-pulse absolute -inset-10 rounded-full bg-gradient-to-tr from-[#FF3B7F]/35 via-[#8B5CF6]/30 to-[#B8FF3B]/20 blur-3xl" />

              {/* Back Phone (Home Screen) */}
              <div className="animate-float-alt relative -mr-10 hidden w-[200px] overflow-hidden rounded-[2.2rem] border-[6px] border-white/15 bg-[#0C0818] opacity-90 shadow-2xl ring-1 ring-white/10 transition-transform duration-500 hover:z-20 hover:scale-[1.03] sm:block">
                <div className="relative aspect-[9/19.2] w-full">
                  <Image
                    src="/screenshots/home-screen.png"
                    alt="VibeMatch anonymous home dashboard"
                    fill
                    sizes="200px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Front Phone (HD FREE Live Call Screen) */}
              <div className="animate-float-front relative z-10 w-[250px] overflow-hidden rounded-[2.6rem] border-[7px] border-white/20 bg-[#0C0818] shadow-2xl shadow-pink-500/25 ring-1 ring-white/15 transition-transform duration-500 hover:scale-[1.02] sm:w-[265px]">
                <BorderBeam
                  size={200}
                  duration={6}
                  borderWidth={2}
                  colorFrom="#FF3B7F"
                  colorTo="#B8FF3B"
                />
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

              {/* Top Left Sticker */}
              <div className="animate-float-slow absolute -left-4 top-6 z-20 hidden items-center gap-1.5 rounded-full border border-[#B8FF3B]/40 bg-[#0D0A1A]/90 px-3 py-1.5 text-xs font-black text-[#B8FF3B] shadow-xl backdrop-blur-md sm:flex">
                <Zap className="h-3.5 w-3.5 fill-[#B8FF3B]" />
                <span>0 COINS</span>
              </div>

              {/* Floating Live Reactions */}
              <div className="animate-float-delayed absolute -right-3 top-10 z-20 hidden flex-col gap-2 sm:flex">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#161029]/90 text-lg shadow-xl backdrop-blur-md">
                  💖
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#161029]/90 text-lg shadow-xl backdrop-blur-md">
                  👋
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#161029]/90 text-lg shadow-xl backdrop-blur-md">
                  🌹
                </span>
              </div>

              {/* Floating Call Pill */}
              <div className="animate-float-slow absolute -bottom-4 left-2 z-20 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#120D24]/95 px-4 py-2.5 shadow-2xl backdrop-blur-md sm:-left-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B8FF3B]/15 text-[#B8FF3B]">
                  <Video className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-white">
                    Unlimited Free Calls
                  </p>
                  <p className="text-[11px] font-bold text-[#B8FF3B]">
                    HD Audio &amp; Video • ₹0
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Magic UI Marquee Ticker */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[#0D0919] py-2">
        <Marquee pauseOnHover className="[--duration:26s] [--gap:1.75rem]">
          {MARQUEE_CHIPS.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-black uppercase tracking-widest text-slate-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF3B]" />
              <span>{chip}</span>
            </span>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#07050F] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#07050F] to-transparent" />
      </div>

      {/* Interactive Gen Z Vibe Picker */}
      <section
        id="vibe-picker"
        className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20"
      >
        <BlurFade inView>
          <VibePicker />
        </BlurFade>
      </section>

      {/* MagicCard Bento Feature Grid */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <BlurFade inView className="mx-auto max-w-2xl text-center">
          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink-300">
            Zero Gatekeeping
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Why Gen Z Ditches Coin Apps for{" "}
            <AuroraText colors={["#B8FF3B", "#22D3EE", "#FF4D8D"]}>
              VibeMatch
            </AuroraText>
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Everything other apps lock behind VIP subscriptions or per-minute
            coins comes unlocked from second one.
          </p>
        </BlurFade>

        <div className="mt-12 grid gap-5 md:grid-cols-6">
          {/* Bento Card 1 - Wide with MagicCard + BorderBeam */}
          <BlurFade inView delay={0.05} className="md:col-span-4">
            <MagicCard
              gradientFrom="#FF3B7F"
              gradientTo="#B8FF3B"
              gradientColor="rgba(184, 255, 59, 0.14)"
              gradientSize={280}
              className="relative h-full rounded-3xl"
            >
              <BorderBeam
                size={220}
                duration={8}
                borderWidth={1.5}
                colorFrom="#B8FF3B"
                colorTo="#FF3B7F"
              />
              <article className="flex h-full flex-col justify-between p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B8FF3B]/30 bg-[#B8FF3B]/15 text-[#B8FF3B]">
                    <PhoneCall className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-[#B8FF3B]/35 bg-[#B8FF3B]/10 px-3 py-1 text-xs font-black text-[#B8FF3B]">
                    ₹0 / MIN FOREVER
                  </span>
                </div>
                <div className="mt-6">
                  <h3 className="text-xl font-black text-white sm:text-2xl">
                    100% Free HD Voice &amp; Video Calls
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                    Talk for 2 minutes or 2 hours. Crystal-clear audio and video
                    with zero coins, zero timers, and zero paywall popups
                    ruining the conversation.
                  </p>
                </div>
              </article>
            </MagicCard>
          </BlurFade>

          {/* Bento Card 2 */}
          <BlurFade inView delay={0.1} className="md:col-span-2">
            <MagicCard
              gradientFrom="#FF3B7F"
              gradientTo="#8B5CF6"
              gradientColor="rgba(255, 59, 127, 0.16)"
              className="h-full rounded-3xl"
            >
              <article className="flex h-full flex-col justify-between p-7">
                <div className="flex items-start justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-pink-400/30 bg-pink-500/15 text-pink-300">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-slate-400 line-through">
                    VIP LOCK
                  </span>
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-black text-white">
                    Gender Match Free
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Pick your preferred match right away — included free without
                    needing a monthly pass.
                  </p>
                </div>
              </article>
            </MagicCard>
          </BlurFade>

          {/* Bento Card 3 */}
          <BlurFade inView delay={0.15} className="md:col-span-2">
            <MagicCard
              gradientFrom="#8B5CF6"
              gradientTo="#22D3EE"
              gradientColor="rgba(139, 92, 246, 0.18)"
              className="h-full rounded-3xl"
            >
              <article className="flex h-full flex-col justify-between p-7">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
                  <Globe2 className="h-6 w-6" />
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-black text-white">
                    7 Indian Languages
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    English, Hindi, Tamil, Telugu, Malayalam, Kannada &amp;
                    Marathi filters so every convo flows naturally.
                  </p>
                </div>
              </article>
            </MagicCard>
          </BlurFade>

          {/* Bento Card 4 */}
          <BlurFade inView delay={0.2} className="md:col-span-2">
            <MagicCard
              gradientFrom="#22D3EE"
              gradientTo="#B8FF3B"
              gradientColor="rgba(34, 211, 238, 0.16)"
              className="h-full rounded-3xl"
            >
              <article className="flex h-full flex-col justify-between p-7">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-black text-white">
                    Low-Key Anonymous Mode
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Free illustrated Boy &amp; Girl avatars. Keep your camera
                    off, text first, and turn on video only if you vibe.
                  </p>
                </div>
              </article>
            </MagicCard>
          </BlurFade>

          {/* Bento Card 5 */}
          <BlurFade inView delay={0.25} className="md:col-span-2">
            <MagicCard
              gradientFrom="#FB7185"
              gradientTo="#FF3B7F"
              gradientColor="rgba(251, 113, 133, 0.16)"
              className="h-full rounded-3xl"
            >
              <article className="flex h-full flex-col justify-between p-7">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/15 text-rose-300">
                    <HeartHandshake className="h-6 w-6" />
                  </div>
                  <div className="flex gap-1 text-base">
                    <span>💖</span>
                    <span>👋</span>
                    <span>🌹</span>
                  </div>
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-black text-white">
                    Live Reactions &amp; Friends
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Drop live emoji reactions, share Food &amp; Music tags, and
                    save real matches to{" "}
                    <strong className="text-white">My Friends</strong>.
                  </p>
                </div>
              </article>
            </MagicCard>
          </BlurFade>
        </div>
      </section>

      {/* Interactive Real App Screenshots */}
      <section
        id="screenshots"
        className="overflow-hidden border-y border-white/10 bg-[#0B0717] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BlurFade inView className="mx-auto mb-12 max-w-2xl text-center">
            <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-purple-200">
              Inside The App
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Tap Any Screen to Preview the Real App
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Clean, fast Android UI — from anonymous anime avatars to live HD
              calls with zero clutter.
            </p>
          </BlurFade>
          <BlurFade inView delay={0.1}>
            <ScreenshotShowcase />
          </BlurFade>
        </div>
      </section>

      {/* VibeMatch vs Other Apps Comparison */}
      <section id="comparison" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="rounded-full border border-pink-400/30 bg-pink-500/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink-300">
              Receipt Check
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
              VibeMatch vs Other Calling Apps
            </h2>
            <p className="mt-3 text-base text-slate-400">
              See why users switch from coin-hungry calling apps to VibeMatch
              for free HD calls, avatars, and Indian language filters.
            </p>
          </div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 rounded-full border border-pink-400/35 bg-pink-500/10 px-5 py-2.5 text-sm font-bold text-pink-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-500/20"
          >
            <span>Read Full Comparison</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <BlurFade inView className="mt-10">
          <ComparisonTable />
        </BlurFade>
      </section>

      {/* Direct APK Installation Guide */}
      <section
        id="install-guide"
        className="border-y border-white/10 bg-[#0B0717] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BlurFade inView className="mx-auto mb-12 max-w-2xl text-center">
            <span className="rounded-full border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#B8FF3B]">
              Direct Official Drop
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Install VibeMatch APK in 30 Seconds
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Skip the Play Store middleman. Grab the verified official APK
              straight from{" "}
              <span className="font-semibold text-white">
                {SITE_URL.replace(/^https?:\/\//, "")}
              </span>
              .
            </p>
          </BlurFade>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <BlurFade inView className="lg:col-span-7">
              <InstallSteps />
            </BlurFade>
            <BlurFade inView delay={0.12} className="lg:col-span-5">
              <ApkQrCard compact />
            </BlurFade>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <BlurFade inView className="mb-10 text-center">
          <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-purple-200">
            Got Questions?
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </BlurFade>
        <BlurFade inView delay={0.08}>
          <FaqAccordion />
        </BlurFade>
      </section>

      {/* Bottom CTA Banner with BorderBeam & ShimmerButton */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <BlurFade inView>
          <div className="gradient-brand relative overflow-hidden rounded-[2.25rem] border border-white/15 px-6 py-12 text-center text-white shadow-2xl shadow-pink-500/25 sm:px-12 sm:py-16">
            <BorderBeam
              size={300}
              duration={7}
              borderWidth={2}
              colorFrom="#B8FF3B"
              colorTo="#22D3EE"
            />
            <div className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-[#B8FF3B]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
                <Users className="h-3.5 w-3.5 text-[#B8FF3B]" />
                <span>Free Forever • {APP_RELEASE.minAndroid}</span>
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
                Ready to Catch a Real Vibe?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-pink-50/90">
                Download the official Android APK straight from our website. Zero
                coins, free anime avatars, and unlimited HD voice &amp; video
                calls.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
                <ShimmerButton
                  href={APP_RELEASE.downloadApiPath}
                  background="#07050F"
                  shimmerColor="#B8FF3B"
                  className="gap-2.5 px-7 py-4 text-base font-black text-[#B8FF3B] shadow-xl hover:scale-[1.03]"
                >
                  <Download className="h-5 w-5" />
                  <span>Download {APP_RELEASE.fileName}</span>
                </ShimmerButton>
                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  <span>APK Details &amp; Install Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </BlurFade>
      </section>
    </>
  );
}
