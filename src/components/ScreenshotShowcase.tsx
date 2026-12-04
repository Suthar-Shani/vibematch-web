"use client";

import { useState } from "react";
import Image from "next/image";
import { APP_SCREENSHOTS } from "@/lib/site";

export function ScreenshotShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = APP_SCREENSHOTS[activeIndex];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="flex justify-center lg:col-span-5">
        <div className="relative mx-auto w-[280px] sm:w-[300px]">
          <div className="animate-blob-pulse absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-pink-400/25 via-purple-400/20 to-emerald-300/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.75rem] border-[8px] border-slate-900 bg-white shadow-2xl shadow-purple-950/20 transition-transform duration-500 hover:scale-[1.015]">
            <div className="mx-auto mt-2 h-1.5 w-16 rounded-full bg-slate-200" />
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
          <div className="mt-4 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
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
                  ? "-translate-y-0.5 border-[#FF4479] bg-gradient-to-br from-pink-50/90 to-purple-50/70 shadow-md shadow-pink-500/10"
                  : "border-slate-200/90 bg-white hover:-translate-y-0.5 hover:border-pink-200 hover:bg-pink-50/30 hover:shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    isSelected
                      ? "bg-[#FF4479] text-white"
                      : "bg-slate-100 text-slate-600 group-hover:bg-pink-100 group-hover:text-[#B81D5B]"
                  }`}
                >
                  {item.badge}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {item.caption}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
