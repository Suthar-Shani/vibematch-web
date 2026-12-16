"use client";

import { useState } from "react";
import Image from "next/image";
import { APP_SCREENSHOTS } from "@/lib/site";
import { BorderBeam } from "@/components/ui/border-beam";

export function ScreenshotShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = APP_SCREENSHOTS[activeIndex];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="flex justify-center lg:col-span-5">
        <div className="relative mx-auto w-[280px] sm:w-[300px]">
          <div className="animate-blob-pulse absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-[#FF3B7F]/35 via-[#8B5CF6]/30 to-[#B8FF3B]/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2.75rem] border-[7px] border-white/15 bg-[#0C0818] shadow-2xl shadow-pink-500/20 ring-1 ring-white/10 transition-transform duration-500 hover:scale-[1.015]">
            <BorderBeam
              size={180}
              duration={7}
              borderWidth={2}
              colorFrom="#FF3B7F"
              colorTo="#B8FF3B"
            />
            <div className="mx-auto mt-2 h-1.5 w-16 rounded-full bg-white/20" />
            <div
              key={active.src}
              className="animate-screen-in relative aspect-[9/19.2] w-full overflow-hidden bg-white"
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="300px"
                className="object-cover object-top"
                priority={activeIndex === 0}
              />
            </div>
          </div>
          <div className="mt-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8FF3B]/35 bg-[#B8FF3B]/10 px-4 py-1.5 text-xs font-extrabold text-[#B8FF3B] shadow-lg shadow-black/40 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8FF3B] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B8FF3B]" />
              </span>
              {active.badge}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
        {APP_SCREENSHOTS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group rounded-2xl border p-5 text-left transition-all duration-300 ${
                isSelected
                  ? "-translate-y-0.5 border-[#FF4D8D] bg-gradient-to-br from-pink-500/20 via-purple-500/15 to-[#120D24] shadow-xl shadow-pink-500/15"
                  : "border-white/10 bg-white/[0.04] hover:-translate-y-0.5 hover:border-pink-400/40 hover:bg-white/[0.08]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    isSelected
                      ? "bg-[#FF3B7F] text-white"
                      : "bg-white/10 text-slate-300 group-hover:bg-pink-500/25 group-hover:text-pink-200"
                  }`}
                >
                  {item.badge}
                </span>
                <span className="font-mono text-xs font-bold text-slate-500">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {item.caption}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
