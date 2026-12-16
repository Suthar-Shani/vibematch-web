"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import QRCode from "qrcode";
import { ArrowDown, QrCode, Smartphone } from "lucide-react";
import { APP_RELEASE, SITE_URL } from "@/lib/site";
import { BorderBeam } from "@/components/ui/border-beam";

const noopSubscribe = () => () => {};
const getClientOrigin = () => window.location.origin;
const getServerOrigin = () => SITE_URL;

export function ApkQrCard({ compact = false }: { compact?: boolean }) {
  const origin = useSyncExternalStore(
    noopSubscribe,
    getClientOrigin,
    getServerOrigin
  );
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const downloadUrl = `${origin}${APP_RELEASE.downloadApiPath}`;

  useEffect(() => {
    let cancelled = false;

    async function generate() {
      try {
        const dataUrl = await QRCode.toDataURL(downloadUrl, {
          width: 272,
          margin: 1,
          errorCorrectionLevel: "M",
          color: {
            dark: "#0F0720",
            light: "#FFFFFF",
          },
        });
        if (!cancelled) {
          setQrDataUrl(dataUrl);
        }
      } catch {
        if (!cancelled) {
          setQrDataUrl("");
        }
      }
    }

    generate();
    return () => {
      cancelled = true;
    };
  }, [downloadUrl]);

  return (
    <div className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
      <BorderBeam
        size={200}
        duration={8}
        borderWidth={1.5}
        colorFrom="#22D3EE"
        colorTo="#FF3B7F"
      />
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-sm font-extrabold text-white">
          <QrCode className="h-4 w-4 text-[#FF4D8D]" />
          <span>Scan to Download</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#B8FF3B]">
          <Smartphone className="h-3 w-3" />
          Android APK
        </span>
      </div>

      {/* Illustrated Animated QR Scan Scene */}
      <div
        className={`relative mx-auto mt-3 flex w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#16102A] via-[#0F0A1D] to-[#1A0D29] ${
          compact ? "h-[315px]" : "h-[340px]"
        }`}
      >
        {/* Background Neon Circles, Leaves & Sparkles SVG */}
        <svg
          viewBox="0 0 420 340"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="hatchLines"
              width="7"
              height="7"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="7"
                stroke="#B8FF3B"
                strokeWidth="2"
                strokeOpacity="0.28"
              />
            </pattern>
          </defs>

          {/* Ground shadow */}
          <ellipse cx="210" cy="306" rx="158" ry="12" fill="#000000" opacity="0.55" />

          {/* Back neon circles */}
          <circle cx="145" cy="145" r="96" fill="#8B5CF6" opacity="0.24" />
          <circle cx="282" cy="128" r="80" fill="#FF3B7F" opacity="0.22" />
          <circle cx="268" cy="212" r="92" fill="#6D28D9" opacity="0.22" />
          <circle cx="105" cy="228" r="56" fill="#B8FF3B" opacity="0.14" />
          <circle cx="195" cy="72" r="34" fill="url(#hatchLines)" />
          <circle cx="322" cy="166" r="30" fill="url(#hatchLines)" />

          {/* Left botanical leaf */}
          <g className="origin-[90px_280px] animate-gentle-sway">
            <path
              d="M90 286 C82 248, 66 226, 48 205"
              stroke="#A78BFA"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <ellipse cx="64" cy="240" rx="14" ry="7" transform="rotate(-32 64 240)" fill="#8B5CF6" />
            <ellipse cx="82" cy="252" rx="13" ry="6.5" transform="rotate(20 82 252)" fill="#A78BFA" />
            <ellipse cx="52" cy="216" rx="12" ry="6" transform="rotate(-55 52 216)" fill="#8B5CF6" />
          </g>

          {/* Right botanical leaf */}
          <g
            className="origin-[332px_284px] animate-gentle-sway"
            style={{ animationDelay: "1.1s" }}
          >
            <path
              d="M332 288 C338 252, 352 224, 370 198"
              stroke="#FF4D8D"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <ellipse cx="354" cy="242" rx="15" ry="7" transform="rotate(28 354 242)" fill="#FF3B7F" />
            <ellipse cx="336" cy="254" rx="13" ry="6.5" transform="rotate(-24 336 254)" fill="#F472B6" />
            <ellipse cx="368" cy="214" rx="12" ry="6" transform="rotate(48 368 214)" fill="#FF3B7F" />
          </g>

          {/* Animated Plus Sparkles */}
          <g className="animate-sparkle origin-[236px_54px]">
            <path d="M236 46 V62 M228 54 H244" stroke="#B8FF3B" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g
            className="animate-sparkle origin-[58px_186px]"
            style={{ animationDelay: "0.9s" }}
          >
            <path d="M58 179 V193 M51 186 H65" stroke="#22D3EE" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          <g
            className="animate-sparkle origin-[356px_268px]"
            style={{ animationDelay: "1.6s" }}
          >
            <path d="M356 261 V275 M349 268 H363" stroke="#FF4479" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </svg>

        {/* Center Giant Phone Frame with Real Scannable QR */}
        <div className="relative z-20 flex flex-col items-center rounded-[1.7rem] border-[4px] border-white/25 bg-[#1B1233] p-1.5 shadow-2xl shadow-pink-500/25">
          {/* Top speaker */}
          <div className="mb-1.5 mt-0.5 h-1 w-10 rounded-full bg-white/30" />

          {/* High-Contrast White Phone Screen for reliable QR scanning */}
          <div className="flex flex-col items-center rounded-[1.25rem] bg-white px-3.5 pb-3 pt-3">
            <a
              href={APP_RELEASE.downloadApiPath}
              aria-label={`Download ${APP_RELEASE.fileName}`}
              className="group relative block p-2 transition-transform hover:scale-[1.03]"
            >
              {/* Scan Corner Brackets */}
              <span className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 rounded-tl border-l-[2.5px] border-t-[2.5px] border-[#FF3B7F]" />
              <span className="pointer-events-none absolute right-0 top-0 h-3.5 w-3.5 rounded-tr border-r-[2.5px] border-t-[2.5px] border-[#FF3B7F]" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 rounded-bl border-b-[2.5px] border-l-[2.5px] border-[#FF3B7F]" />
              <span className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 rounded-br border-b-[2.5px] border-r-[2.5px] border-[#FF3B7F]" />

              <div className="relative overflow-hidden rounded-lg bg-white">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt={`QR code to download ${APP_RELEASE.fileName}`}
                    width={136}
                    height={136}
                    className="block bg-white"
                  />
                ) : (
                  <div className="flex h-[136px] w-[136px] items-center justify-center bg-white text-[11px] text-slate-400">
                    Loading QR...
                  </div>
                )}
                <div className="animate-qr-scan pointer-events-none absolute inset-x-0 top-0 h-1 rounded-full bg-gradient-to-r from-transparent via-[#FF3B7F] to-transparent" />
              </div>
            </a>

            {/* Animated QR SCAN Pill inside Phone */}
            <a
              href={APP_RELEASE.downloadApiPath}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#090613] px-3.5 py-1 text-[11px] font-extrabold tracking-wider text-white shadow-sm transition-transform hover:scale-105"
            >
              <span>QR SCAN</span>
              <ArrowDown className="animate-arrow-bounce h-3 w-3 text-[#B8FF3B]" />
            </a>
          </div>

          {/* Bottom home button ring */}
          <div className="mb-0.5 mt-1.5 h-4 w-4 rounded-full border-2 border-white/25" />
        </div>

        {/* Left Illustrated Character (Boy with Phone) */}
        <svg
          viewBox="0 0 120 260"
          className="animate-gentle-sway pointer-events-none absolute bottom-2 left-1 z-10 hidden h-[200px] w-[92px] sm:block"
          aria-hidden="true"
        >
          <path d="M46 146 L38 232 L54 232 L62 162 L76 232 L92 232 L82 146 Z" fill="#1D4ED8" stroke="#07050F" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M36 232 L54 232 L56 244 L28 244 Z" fill="#FF3B7F" stroke="#07050F" strokeWidth="2.2" />
          <path d="M75 232 L93 232 L99 244 L73 244 Z" fill="#FF3B7F" stroke="#07050F" strokeWidth="2.2" />
          <path d="M36 74 C38 60, 52 56, 66 56 C78 56, 88 64, 90 78 L86 146 L42 146 Z" fill="#B8FF3B" stroke="#07050F" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M38 78 L22 108 L40 120 L52 96" fill="#FB923C" stroke="#07050F" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 82 L94 124 L82 146" fill="#FB923C" stroke="#07050F" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="14" y="88" width="16" height="26" rx="3" transform="rotate(-18 14 88)" fill="#8B5CF6" stroke="#07050F" strokeWidth="2" />
          <rect x="54" y="42" width="12" height="16" rx="4" fill="#FB923C" stroke="#07050F" strokeWidth="2" />
          <circle cx="58" cy="34" r="14" fill="#FB923C" stroke="#07050F" strokeWidth="2.3" />
          <path d="M44 32 C42 18, 56 12, 70 18 C78 22, 75 34, 68 32 C62 28, 52 28, 44 32 Z" fill="#0F172A" />
          <path d="M52 38 Q56 42 60 39" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>

        {/* Right Illustrated Character (Girl with Phone) */}
        <svg
          viewBox="0 0 120 260"
          className="animate-gentle-sway pointer-events-none absolute bottom-2 right-1 z-10 hidden h-[196px] w-[90px] sm:block"
          style={{ animationDelay: "0.8s" }}
          aria-hidden="true"
        >
          <path d="M44 148 L26 230 L42 232 L58 164 L68 234 L84 234 L76 148 Z" fill="#2563EB" stroke="#07050F" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 230 L42 232 L40 243 L16 240 Z" fill="#22D3EE" stroke="#07050F" strokeWidth="2.2" />
          <path d="M68 234 L84 234 L89 244 L64 244 Z" fill="#22D3EE" stroke="#07050F" strokeWidth="2.2" />
          <path d="M42 74 C44 62, 54 58, 66 58 C78 58, 86 66, 88 80 L80 148 L42 148 Z" fill="#FF3B7F" stroke="#07050F" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M46 82 L26 106 L44 114 L56 96" fill="#FDBA74" stroke="#07050F" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M82 82 L88 106 L52 108" fill="#FDBA74" stroke="#07050F" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="20" y="96" width="22" height="14" rx="3" transform="rotate(-12 20 96)" fill="#22D3EE" stroke="#07050F" strokeWidth="2" />
          <path d="M44 26 C38 38, 36 52, 42 58 L84 56 C88 44, 82 22, 64 20 C52 18, 46 22, 44 26 Z" fill="#0F172A" />
          <circle cx="58" cy="36" r="13" fill="#FDBA74" stroke="#07050F" strokeWidth="2.3" />
          <path d="M46 30 C48 20, 66 18, 74 28 C66 26, 54 28, 46 30 Z" fill="#0F172A" />
          <path d="M51 40 Q55 44 59 41" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      <p className="mt-3 text-center text-xs font-semibold text-slate-400">
        Point your phone camera at the QR to install{" "}
        <span className="font-bold text-white">{APP_RELEASE.fileName}</span>
      </p>
    </div>
  );
}
