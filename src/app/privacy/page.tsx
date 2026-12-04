import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read VibeMatch's privacy-first commitment: anonymous avatars, optional profiles, and encrypted voice & video call handling.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "VibeMatch Privacy Policy",
    url: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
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
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-extrabold text-slate-900">
            1. Anonymous-First Design
          </h2>
          <p className="mt-2">
            VibeMatch allows you to connect using an anonymous display name and
            free illustrated Boy or Girl avatars without forcing you to upload
            personal photos or expose your phone number to other users.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900">
            2. Profile &amp; Matching Preferences
          </h2>
          <p className="mt-2">
            Information you choose in Edit Your Profile—such as your avatar,
            nickname, bio, gender selection, and spoken languages—is used solely
            to pair you with compatible matches and display your chosen persona
            during active sessions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900">
            3. Free Voice &amp; Video Calls
          </h2>
          <p className="mt-2">
            Live voice and video streams are transmitted strictly to enable
            real-time calls between matched users. You remain in control of your
            microphone and camera controls at all times during a call.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900">
            4. Direct APK Website Distribution
          </h2>
          <p className="mt-2">
            Because VibeMatch is distributed directly through our official
            website and not through Google Play Store, always verify you are
            downloading the APK exclusively from this official domain.
          </p>
        </section>
      </div>
    </div>
  );
}
