import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  Download,
  ShieldCheck,
  Smartphone,
  HardDrive,
  Calendar,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { APP_RELEASE, SITE_URL } from "@/lib/site";
import { InstallSteps } from "@/components/InstallSteps";
import { ApkQrCard } from "@/components/ApkQrCard";
import { JsonLd } from "@/components/JsonLd";
import { AuroraText } from "@/components/ui/aurora-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BlurFade } from "@/components/ui/blur-fade";

export const metadata: Metadata = {
  title: "Download VibeMatch APK (Official Direct Android App)",
  description: `Download ${APP_RELEASE.fileName} (${APP_RELEASE.fileSize}) directly from the official VibeMatch website. Not hosted on Google Play Store. 100% free HD voice and video calls for ${APP_RELEASE.minAndroid}.`,
  alternates: {
    canonical: "/download",
  },
  openGraph: {
    title: "Download VibeMatch Official Android APK — 100% Free Calls",
    description:
      "Get the official VibeMatch APK directly from our website. Free HD voice & video calls, free avatars, and instant matching.",
    url: `${SITE_URL}/download`,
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
      name: "Download APK",
      item: `${SITE_URL}/download`,
    },
  ],
};

function getApkFileStatus() {
  const apkPath = join(
    process.cwd(),
    "public",
    "downloads",
    APP_RELEASE.fileName
  );
  if (!existsSync(apkPath)) {
    return { ready: false, sizeLabel: APP_RELEASE.fileSize };
  }
  const bytes = statSync(apkPath).size;
  const mb = (bytes / (1024 * 1024)).toFixed(1);
  return { ready: true, sizeLabel: `${mb} MB` };
}

async function ApkStatusBanner({
  searchParams,
}: {
  searchParams: Promise<{ apk?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const apkStatus = getApkFileStatus();
  const isPending = params?.apk === "pending" || !apkStatus.ready;

  if (isPending) {
    return (
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <div>
          <p className="font-bold text-white">
            APK binary not uploaded yet in{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-amber-200">
              public/downloads/{APP_RELEASE.fileName}
            </code>
          </p>
          <p className="mt-1 text-xs leading-relaxed text-amber-100/80">
            Place your signed Android <code className="font-mono">.apk</code>{" "}
            build at{" "}
            <code className="font-mono">
              public/downloads/{APP_RELEASE.fileName}
            </code>{" "}
            and the Download button below will automatically stream it with
            proper Android APK headers.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-[#B8FF3B]/35 bg-[#B8FF3B]/10 px-4 py-2.5 text-sm font-bold text-[#D6FF87]">
      <CheckCircle2 className="h-5 w-5 text-[#B8FF3B]" />
      <span>
        Verified APK ({apkStatus.sizeLabel}) is live and ready to download
      </span>
    </div>
  );
}

export default function DownloadPage({
  searchParams,
}: {
  searchParams: Promise<{ apk?: string }>;
}) {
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

      <div className="glass-card relative mt-6 overflow-hidden rounded-[2rem] p-7 sm:p-10">
        <BorderBeam
          size={280}
          duration={9}
          borderWidth={1.5}
          colorFrom="#FF3B7F"
          colorTo="#B8FF3B"
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#FF3B7F]/15 blur-3xl" />
        <div className="relative grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BlurFade>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 px-3.5 py-1 text-xs font-bold text-[#D6FF87]">
                <ShieldCheck className="h-4 w-4 text-[#B8FF3B]" />
                <span>{APP_RELEASE.playStoreStatus}</span>
              </div>

              <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
                Download{" "}
                <AuroraText colors={["#FF3B7F", "#C084FC", "#B8FF3B"]}>
                  VibeMatch APK
                </AuroraText>
              </h1>
            </BlurFade>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
              Install the official Android package directly from our website for
              100% free HD voice calls, video calls, free avatars, and regional
              language matching.
            </p>

            <Suspense fallback={null}>
              <ApkStatusBanner searchParams={searchParams} />
            </Suspense>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Smartphone className="h-4 w-4 text-[#FF4D8D]" />
                  <span>Version</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-white">
                  v{APP_RELEASE.version}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <HardDrive className="h-4 w-4 text-[#FF4D8D]" />
                  <span>File Size</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-white">
                  {APP_RELEASE.fileSize}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-[#B8FF3B]" />
                  <span>Requirement</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-white">
                  {APP_RELEASE.minAndroid}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Calendar className="h-4 w-4 text-purple-300" />
                  <span>Updated</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-white">
                  {APP_RELEASE.updatedAt}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ShimmerButton
                href={APP_RELEASE.downloadApiPath}
                background="linear-gradient(135deg, #FF3B7F 0%, #9333EA 100%)"
                shimmerColor="#B8FF3B"
                className="gap-2.5 px-7 py-4 text-base font-extrabold shadow-xl shadow-pink-500/30 hover:scale-[1.03]"
              >
                <Download className="h-5 w-5" />
                <span>Download {APP_RELEASE.fileName}</span>
              </ShimmerButton>
              <Link
                href="/compare"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Compare vs Other Apps
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ApkQrCard />
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
          Step-by-Step Android Installation Guide
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Follow these quick steps after tapping Download above.
        </p>
        <div className="mt-8">
          <InstallSteps />
        </div>
      </section>
    </div>
  );
}
