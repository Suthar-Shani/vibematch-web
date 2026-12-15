"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";

const MOBILE_LINKS = [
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
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-200 bg-white text-slate-700 transition-colors hover:bg-pink-50 hover:text-[#B81D5B]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="absolute inset-x-0 top-full border-b border-pink-100 bg-white/95 px-4 py-4 shadow-lg backdrop-blur-md"
        >
          <ul className="flex flex-col gap-1">
            {MOBILE_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-pink-50 hover:text-[#B81D5B]"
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
