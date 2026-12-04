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
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <p className="font-bold">
            APK binary not uploaded yet in{" "}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">
              public/downloads/{APP_RELEASE.fileName}
            </code>
          </p>
          <p className="mt-1 text-xs leading-relaxed text-amber-800">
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
    <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-800">
      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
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
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-[#B81D5B]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to VibeMatch Home</span>
      </Link>

      <div className="animate-fade-up mt-6 rounded-[2rem] border border-pink-100 bg-gradient-to-br from-[#FFF6F9] via-white to-[#F7F3FF] p-8 shadow-xl shadow-purple-950/5 sm:p-10">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>{APP_RELEASE.playStoreStatus}</span>
            </div>

            <h1 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Download VibeMatch APK
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Install the official Android package directly from our website for
              100% free HD voice calls, video calls, free avatars, and regional
              language matching.
            </p>

            <Suspense fallback={null}>
              <ApkStatusBanner searchParams={searchParams} />
            </Suspense>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-pink-100 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <Smartphone className="h-4 w-4 text-[#B81D5B]" />
                  <span>Version</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-slate-900">
                  v{APP_RELEASE.version}
                </p>
              </div>

              <div className="rounded-2xl border border-pink-100 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <HardDrive className="h-4 w-4 text-[#B81D5B]" />
                  <span>File Size</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-slate-900">
                  {APP_RELEASE.fileSize}
                </p>
              </div>

              <div className="rounded-2xl border border-pink-100 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Requirement</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-slate-900">
                  {APP_RELEASE.minAndroid}
                </p>
              </div>

              <div className="rounded-2xl border border-pink-100 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <Calendar className="h-4 w-4 text-[#6B21A8]" />
                  <span>Updated</span>
                </div>
                <p className="mt-1.5 text-base font-extrabold text-slate-900">
                  {APP_RELEASE.updatedAt}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={APP_RELEASE.downloadApiPath}
                className="cta-shine inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF4479] to-[#B81D5B] px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-pink-500/25 transition-all duration-300 hover:scale-[1.03]"
              >
                <Download className="h-5 w-5" />
                <span>Download {APP_RELEASE.fileName}</span>
              </a>
              <Link
                href="/compare"
                className="inline-flex items-center justify-center rounded-full border border-purple-200 bg-white px-5 py-4 text-sm font-bold text-[#4C1D57] transition-colors hover:bg-purple-50"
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
        <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
          Step-by-Step Android Installation Guide
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Follow these quick steps after tapping Download above.
        </p>
        <div className="mt-8">
          <InstallSteps />
        </div>
      </section>
    </div>
  );
}
