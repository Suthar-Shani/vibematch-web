import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use & Community Safety",
  description:
    "VibeMatch community guidelines, respectful calling rules, and official APK terms of use.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "VibeMatch Terms & Community Safety",
    url: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-[#B81D5B]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Home</span>
      </Link>

      <h1 className="mt-6 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
        Terms of Use &amp; Community Safety
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-extrabold text-slate-900">
            1. Eligibility &amp; Respectful Conduct
          </h2>
          <p className="mt-2">
            VibeMatch is intended for adults (18+) seeking friendly anonymous
            conversations and free voice/video calls. Harassment, hate speech,
            spam, nudity, or illegal behavior is strictly prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900">
            2. Free Calling Access
          </h2>
          <p className="mt-2">
            Core voice calling, video calling, text chat, and illustrated
            avatars are provided free of charge. Abuse of the platform or
            automated bots may result in immediate disconnection or device bans.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900">
            3. Official APK Package
          </h2>
          <p className="mt-2">
            Do not redistribute modified or tampered versions of the VibeMatch
            APK. Always download the latest official release directly from this
            website.
          </p>
        </section>
      </div>
    </div>
  );
}
