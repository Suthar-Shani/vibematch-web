import { CheckCircle2, MinusCircle } from "lucide-react";
import { COMPARISON_ROWS } from "@/lib/site";

export function ComparisonTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-xl shadow-purple-900/5">
      {/* Stacked mobile comparison cards */}
      <div className="divide-y divide-pink-100 sm:hidden">
        {COMPARISON_ROWS.map((row) => (
          <div
            key={row.feature}
            className={
              row.vibematchHighlight
                ? "space-y-3 bg-pink-50/20 p-5"
                : "space-y-3 p-5"
            }
          >
            <h3 className="text-sm font-extrabold text-slate-900">
              {row.feature}
            </h3>
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                VibeMatch (100% Free)
              </p>
              <div className="mt-1 flex items-start gap-2 text-sm font-medium text-slate-800">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{row.vibematch}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Other Calling Apps
              </p>
              <div className="mt-1 flex items-start gap-2 text-sm text-slate-600">
                <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{row.otherApps}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop and tablet comparison table */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-pink-100 bg-gradient-to-r from-[#FFF5F8] via-white to-[#F7F3FF]">
              <th className="px-6 py-5 text-sm font-bold text-slate-700">
                Feature
              </th>
              <th className="px-6 py-5 text-sm font-extrabold text-[#B81D5B]">
                <div className="inline-flex items-center gap-2">
                  <span>VibeMatch</span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    100% Free
                  </span>
                </div>
              </th>
              <th className="px-6 py-5 text-sm font-bold text-slate-500">
                Other Calling Apps
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {COMPARISON_ROWS.map((row) => (
              <tr
                key={row.feature}
                className={
                  row.vibematchHighlight
                    ? "bg-pink-50/20 transition-colors hover:bg-pink-50/40"
                    : "transition-colors hover:bg-slate-50/60"
                }
              >
                <td className="px-6 py-4 font-bold text-slate-900">
                  {row.feature}
                </td>
                <td className="px-6 py-4 font-medium text-slate-800">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{row.vibematch}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <MinusCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    <span>{row.otherApps}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
