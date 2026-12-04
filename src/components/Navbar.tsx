import Link from "next/link";
import Image from "next/image";
import { Download } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-pink-100/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="VibeMatch Home"
        >
          <Image
            src="/logo.svg"
            alt="VibeMatch logo"
            width={36}
            height={36}
            className="h-9 w-9 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            priority
          />
          <span className="text-xl font-extrabold tracking-tight text-[#B81D5B]">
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

        <div className="flex items-center gap-3">
          <Link
            href="/download"
            className="hidden rounded-full border border-pink-200 px-4 py-2 text-xs font-bold text-[#B81D5B] transition-colors hover:bg-pink-50 sm:inline-flex"
          >
            APK v{APP_RELEASE.version}
          </Link>
          <a
            href={APP_RELEASE.downloadApiPath}
            className="cta-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF4479] to-[#B81D5B] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-pink-500/35"
          >
            <Download className="h-4 w-4" />
            <span>Download APK</span>
          </a>
        </div>
      </div>
    </header>
  );
}
