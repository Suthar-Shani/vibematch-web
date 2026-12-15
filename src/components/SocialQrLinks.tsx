"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@Vibematch-i4w",
    icon: FaYoutube,
    color: "#DC2626",
    cardClass:
      "border-red-200/80 bg-red-50/60 text-red-600 hover:border-red-300 hover:bg-red-50 hover:shadow-red-100",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/vibematch.bond/",
    icon: FaInstagram,
    color: "#DB2777",
    cardClass:
      "border-pink-200/80 bg-pink-50/60 text-pink-600 hover:border-pink-300 hover:bg-pink-50 hover:shadow-pink-100",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597207691361",
    icon: FaFacebook,
    color: "#2563EB",
    cardClass:
      "border-blue-200/80 bg-blue-50/60 text-blue-600 hover:border-blue-300 hover:bg-blue-50 hover:shadow-blue-100",
  },
] as const;

let cachedQrMap: Record<string, string> | null = null;
let pendingQrPromise: Promise<Record<string, string>> | null = null;

function getSocialQrMap(): Promise<Record<string, string>> {
  if (cachedQrMap) {
    return Promise.resolve(cachedQrMap);
  }
  if (!pendingQrPromise) {
    pendingQrPromise = Promise.all(
      SOCIAL_LINKS.map(async (item) => {
        try {
          const dataUrl = await QRCode.toDataURL(item.href, {
            width: 160,
            margin: 1,
            errorCorrectionLevel: "M",
            color: {
              dark: "#1E1B4B",
              light: "#FFFFFF",
            },
          });
          return [item.name, dataUrl] as const;
        } catch {
          return [item.name, ""] as const;
        }
      })
    ).then((entries) => {
      cachedQrMap = Object.fromEntries(entries);
      return cachedQrMap;
    });
  }
  return pendingQrPromise;
}

export function SocialQrLinks() {
  const [qrMap, setQrMap] = useState<Record<string, string>>(
    () => cachedQrMap ?? {}
  );

  useEffect(() => {
    if (cachedQrMap) {
      return;
    }
    let cancelled = false;

    getSocialQrMap().then((resolved) => {
      if (!cancelled) {
        setQrMap(resolved);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        Follow &amp; Scan VibeMatch
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-3">
        {SOCIAL_LINKS.map(({ name, href, icon: Icon, cardClass }) => (
          <Link
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow VibeMatch on ${name}`}
            className={`group flex flex-col items-center gap-2 rounded-2xl border p-2.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${cardClass}`}
          >
            <div className="overflow-hidden rounded-lg bg-white p-1 shadow-xs">
              {qrMap[name] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrMap[name]}
                  alt={`${name} QR code`}
                  width={68}
                  height={68}
                  className="block h-[68px] w-[68px]"
                />
              ) : (
                <div className="flex h-[68px] w-[68px] items-center justify-center text-[10px] text-slate-400">
                  QR...
                </div>
              )}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
              <Icon className="h-3.5 w-3.5" />
              <span>{name}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
