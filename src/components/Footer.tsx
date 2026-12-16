import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";
import { SocialQrLinks } from "@/components/SocialQrLinks";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#090613] text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-pink-500/30 bg-pink-500/10">
                <Image
                  src="/logo.svg"
                  alt="VibeMatch logo"
                  width={26}
                  height={26}
                  className="h-6 w-6"
                />
              </span>
              <span className="text-lg font-black tracking-tight text-white">
                VIBE<span className="text-[#FF4D8D]">MATCH</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              100% free HD voice &amp; video calling app to meet new friends
              anonymously. Free illustrated avatars, gender &amp; language filters,
              and zero coin paywalls.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B8FF3B]/25 bg-[#B8FF3B]/10 px-3.5 py-1.5 text-xs font-semibold text-[#D6FF87]">
              <ShieldCheck className="h-4 w-4 text-[#B8FF3B]" />
              <span>
                Official Direct APK Website • Not on Google Play Store
              </span>
            </div>

            <SocialQrLinks />
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/download"
                  className="transition-colors hover:text-[#B8FF3B]"
                >
                  Download APK (v{APP_RELEASE.version})
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="transition-colors hover:text-[#FF4D8D]"
                >
                  VibeMatch vs Other Apps
                </Link>
              </li>
              <li>
                <Link
                  href="/#vibe-picker"
                  className="transition-colors hover:text-white"
                >
                  Interactive Vibe Check
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="transition-colors hover:text-white"
                >
                  Free HD Calls &amp; Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#install-guide"
                  className="transition-colors hover:text-white"
                >
                  Android Install Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Trust &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="transition-colors hover:text-white"
                >
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {APP_RELEASE.updatedAt.slice(0, 4)} VibeMatch. Official Android APK
            distribution ({APP_RELEASE.minAndroid}).
          </p>
          <p className="text-slate-400">
            Zero Coins • Free HD Voice &amp; Video Calls • Direct Official APK.
          </p>
        </div>
      </div>
    </footer>
  );
}
