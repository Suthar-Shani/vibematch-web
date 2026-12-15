import Link from "next/link";
import Image from "next/image";
import { Download } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";
import { MobileNav } from "@/components/MobileNav";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-pink-100/80 bg-white/85 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-3.5">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 focus:outline-none sm:gap-2.5"
          aria-label="VibeMatch Home"
        >
          <Image
            src="/logo.svg"
            alt="VibeMatch logo"
            width={36}
            height={36}
            className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 sm:h-9 sm:w-9"
          />
          <span className="text-base font-extrabold tracking-tight text-[#B81D5B] sm:text-xl">
            VIBEMATCH
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-sm font-semibold text-slate-700 md:flex"
        >
          <Link
            href="/#features"
            className="transition-colors hover:text-[#B81D5B]"
          >
            Features
          </Link>
          <Link
            href="/#screenshots"
            className="transition-colors hover:text-[#B81D5B]"
          >
            App Preview
          </Link>
          <Link
            href="/compare"
            className="transition-colors hover:text-[#B81D5B]"
          >
            Compare Apps
          </Link>
          <Link
            href="/#install-guide"
            className="transition-colors hover:text-[#B81D5B]"
          >
            How to Install
          </Link>
          <Link
            href="/#faq"
            className="transition-colors hover:text-[#B81D5B]"
          >
            FAQ
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/download"
            className="hidden rounded-full border border-pink-200 px-4 py-2 text-xs font-bold text-[#B81D5B] transition-colors hover:bg-pink-50 sm:inline-flex"
          >
            APK v{APP_RELEASE.version}
          </Link>
          <a
            href={APP_RELEASE.downloadApiPath}
            className="cta-shine inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF4479] to-[#B81D5B] px-3 py-2 text-xs font-bold text-white shadow-md shadow-pink-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-pink-500/35 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Download APK</span>
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
