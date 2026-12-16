import { Download, Settings2, PhoneCall, ShieldCheck } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";
import { MagicCard } from "@/components/ui/magic-card";

const STEPS = [
  {
    step: "01",
    icon: Download,
    title: "Download Official APK",
    description: `Tap "Get APK Free" right here to save ${APP_RELEASE.fileName} (${APP_RELEASE.fileSize}) straight to your Android device.`,
  },
  {
    step: "02",
    icon: Settings2,
    title: "Allow Browser Install",
    description:
      'Open the downloaded APK. If Android asks, tap Settings and toggle "Allow from this source" once.',
  },
  {
    step: "03",
    icon: PhoneCall,
    title: "Pick Avatar & Call Free",
    description:
      "Launch VibeMatch, pick a 100% free avatar, choose your languages, and start unlimited HD voice & video calls.",
  },
];

export function InstallSteps() {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <MagicCard
              key={item.step}
              gradientFrom="#FF3B7F"
              gradientTo="#B8FF3B"
              gradientColor="rgba(255, 59, 127, 0.14)"
              className="group relative rounded-3xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF3B7F] to-[#9333EA] text-white shadow-lg shadow-pink-500/25 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-bold text-[#B8FF3B]">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </MagicCard>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#B8FF3B]" />
          <div>
            <p className="text-sm font-extrabold text-white">
              Why isn&apos;t VibeMatch on Google Play Store?
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
              Hosting directly on our official site avoids store commission fees
              and restrictions — keeping HD calling and gender/language filters
              100% free for everyone.
            </p>
          </div>
        </div>
        <a
          href={APP_RELEASE.downloadApiPath}
          className="cta-shine shrink-0 rounded-full bg-[#B8FF3B] px-5 py-2.5 text-xs font-black text-[#07050F] shadow-md transition-all duration-300 hover:scale-[1.03]"
        >
          Get {APP_RELEASE.fileName}
        </a>
      </div>
    </div>
  );
}
