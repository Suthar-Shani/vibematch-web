import { Download, Settings2, PhoneCall, ShieldCheck } from "lucide-react";
import { APP_RELEASE } from "@/lib/site";

const STEPS = [
  {
    step: "Step 1",
    icon: Download,
    title: "Download Official APK",
    description: `Tap "Download APK" right here on our website to save ${APP_RELEASE.fileName} (${APP_RELEASE.fileSize}) directly to your Android phone.`,
  },
  {
    step: "Step 2",
    icon: Settings2,
    title: "Allow Browser Install",
    description:
      'Open the downloaded APK file. If Android prompts you, tap Settings and enable "Allow from this source" once.',
  },
  {
    step: "Step 3",
    icon: PhoneCall,
    title: "Pick Avatar & Call Free",
    description:
      "Install VibeMatch, pick a 100% free avatar, select your languages, and start unlimited free HD voice & video calls.",
  },
];

export function InstallSteps() {
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="group relative rounded-3xl border border-pink-100 bg-white p-7 shadow-lg shadow-purple-950/5 transition-all duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-xl hover:shadow-pink-500/10"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF4479] to-[#B81D5B] text-white shadow-md shadow-pink-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-[#6B21A8]">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-sm font-bold text-emerald-950">
              Why isn&apos;t VibeMatch on Google Play Store?
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-emerald-800">
              Hosting directly on our website avoids app-store commission fees
              and arbitrary restrictions — keeping HD calling and gender/language
              matching 100% free for every user.
            </p>
          </div>
        </div>
        <a
          href={APP_RELEASE.downloadApiPath}
          className="cta-shine shrink-0 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-300 hover:scale-[1.03] hover:bg-emerald-700"
        >
          Get {APP_RELEASE.fileName}
        </a>
      </div>
    </div>
  );
}
