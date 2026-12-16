"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";

const MOBILE_LINKS = [
  { href: "/app", label: "Live Web Match ⚡" },
  { href: "/#vibe-picker", label: "Try Vibe Check ✨" },
  { href: "/#features", label: "Features" },
  { href: "/#screenshots", label: "App Preview" },
  { href: "/compare", label: "Compare Apps" },
  { href: "/#install-guide", label: "How to Install" },
  { href: "/#faq", label: "FAQ" },
  { href: "/download", label: `APK Details (v${APP_RELEASE.version})` },
] as const;

/** Responsive mobile navigation drawer trigger and menu for viewports below md. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-menu"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-pink-400/50 hover:bg-white/10 hover:text-white"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="absolute inset-x-0 top-full border-b border-white/10 bg-[#0D0919]/95 px-4 py-4 shadow-2xl backdrop-blur-xl"
        >
          <ul className="flex flex-col gap-1">
            {MOBILE_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-[#B8FF3B]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
