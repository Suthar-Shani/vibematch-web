import Link from "next/link";
import Image from "next/image";
import { Download } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";
import { MobileNav } from "@/components/MobileNav";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07050F]/80 backdrop-blur-xl">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-3.5">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 focus:outline-none sm:gap-2.5"
          aria-label="VibeMatch Home"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-pink-500/30 bg-pink-500/10 shadow-md shadow-pink-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
            <Image
              src="/logo.svg"
              alt="VibeMatch logo"
              width={28}
              height={28}
              className="h-7 w-7"
            />
          </span>
          <span className="text-base font-black tracking-tight text-white sm:text-xl">
            VIBE<span className="text-[#FF4D8D]">MATCH</span>
          </span>
          <span className="hidden rounded-full border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#B8FF3B] lg:inline-flex">
            0 Coins
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 text-sm font-semibold text-slate-300 md:flex"
        >
          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 font-extrabold text-[#B8FF3B] transition-colors hover:text-white"
          >
            <span className="h-2 w-2 rounded-full bg-[#B8FF3B]" />
            <span>Live Match</span>
          </Link>
          <Link
            href="/#vibe-picker"
            className="transition-colors hover:text-[#B8FF3B]"
          >
            Vibe Check
          </Link>
          <Link
            href="/#features"
            className="transition-colors hover:text-white"
          >
            Features
          </Link>
          <Link
            href="/#screenshots"
            className="transition-colors hover:text-white"
          >
            App Preview
          </Link>
          <Link
            href="/compare"
            className="transition-colors hover:text-[#FF4D8D]"
          >
            Compare Apps
          </Link>
          <Link
            href="/#install-guide"
            className="transition-colors hover:text-white"
          >
            Install
          </Link>
          <Link
            href="/#faq"
            className="transition-colors hover:text-white"
          >
            FAQ
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/download"
            className="hidden rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-200 transition-colors hover:border-pink-400/50 hover:bg-white/10 sm:inline-flex"
          >
            v{APP_RELEASE.version} APK
          </Link>
          <ShimmerButton
            href={APP_RELEASE.downloadApiPath}
            background="linear-gradient(135deg, #FF3B7F 0%, #E11D62 52%, #9333EA 100%)"
            shimmerColor="#B8FF3B"
            shimmerDuration="2.6s"
            className="gap-1.5 px-3.5 py-2 text-xs font-extrabold shadow-lg shadow-pink-500/30 hover:scale-[1.04] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Get APK Free</span>
          </ShimmerButton>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
