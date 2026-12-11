import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";
import { FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";


export function Footer() {
  return (
    <footer className="border-t border-pink-100 bg-[#FAF7FC] text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/logo.svg"
                alt="VibeMatch logo"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="text-lg font-extrabold tracking-tight text-[#B81D5B]">
                VIBEMATCH
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              100% free HD voice and video calling app to meet new friends
              anonymously. Choose free illustrated avatars, match by language
              and gender, and call without coin limits.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />



              <span>
                Official Direct APK Website • Not Hosted on Google Play Store
              </span>


            </div>
          </div>


          <div>
            <h3 className="text-sm font-bold text-slate-900">Product</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/download"
                  className="transition-colors hover:text-[#B81D5B]"
                >
                  Download APK (v{APP_RELEASE.version})
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="transition-colors hover:text-[#B81D5B]"
                >
                  VibeMatch vs Other Apps
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="transition-colors hover:text-[#B81D5B]"
                >
                  Free HD Calls & Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#install-guide"
                  className="transition-colors hover:text-[#B81D5B]"
                >
                  Android Install Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">Trust & Legal</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-[#B81D5B]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-[#B81D5B]"
                >
                  Terms & Community Safety
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="transition-colors hover:text-[#B81D5B]"
                >
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <Link
              href="https://www.youtube.com/@Vibematch-i4w"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 hover:scale-110 transition-transform"
            >
              <FaYoutube size={40} />
            </Link>
            <Link
              href="https://www.instagram.com/vibematch.bond/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-600 hover:scale-110 transition-transform"
            >
              <FaInstagram size={40} />
            </Link>

            <Link
              href="https://www.facebook.com/profile.php?id=61597207691361"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:scale-110 transition-transform"
            >
              <FaFacebook size={40} />
            </Link>


          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-pink-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {APP_RELEASE.updatedAt.slice(0, 4)} VibeMatch. Official Android APK
            distribution ({APP_RELEASE.minAndroid}).
          </p>
          <p>
            100% Free HD Voice &amp; Video Calls • Direct Official Website APK.
          </p>
        </div>
      </div>
    </footer>
  );
}
