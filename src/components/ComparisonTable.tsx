import { CheckCircle2, MinusCircle } from "lucide-react";
import { COMPARISON_ROWS } from "@/lib/site";
import { BorderBeam } from "@/components/ui/border-beam";

export function ComparisonTable() {
  return (
    <div className="glass-card relative overflow-hidden rounded-3xl">
      <BorderBeam
        size={260}
        duration={10}
        borderWidth={1.5}
        colorFrom="#FF3B7F"
        colorTo="#B8FF3B"
      />
      {/* Stacked mobile comparison cards */}
      <div className="divide-y divide-white/10 sm:hidden">
        {COMPARISON_ROWS.map((row) => (
          <div
            key={row.feature}
            className={
              row.vibematchHighlight
                ? "space-y-3 bg-pink-500/[0.06] p-5"
                : "space-y-3 p-5"
            }
          >
            <h3 className="text-sm font-extrabold text-white">{row.feature}</h3>
            <div className="rounded-2xl border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 p-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8FF3B]">
                VibeMatch (100% Free)
              </p>
              <div className="mt-1 flex items-start gap-2 text-sm font-medium text-slate-100">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8FF3B]" />
                <span>{row.vibematch}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Other Calling Apps
              </p>
              <div className="mt-1 flex items-start gap-2 text-sm text-slate-400">
                <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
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
            <tr className="border-b border-white/10 bg-gradient-to-r from-[#FF3B7F]/15 via-[#18122B] to-[#8B5CF6]/15">
              <th className="px-6 py-5 text-sm font-bold text-slate-300">
                Feature
              </th>
              <th className="px-6 py-5 text-sm font-black text-white">
                <div className="inline-flex items-center gap-2">
                  <span>VibeMatch</span>
                  <span className="rounded-full bg-[#B8FF3B] px-2.5 py-0.5 text-xs font-black text-[#07050F]">
                    100% Free
                  </span>
                </div>
              </th>
              <th className="px-6 py-5 text-sm font-bold text-slate-400">
                Other Calling Apps
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-sm">
            {COMPARISON_ROWS.map((row) => (
              <tr
                key={row.feature}
                className={
                  row.vibematchHighlight
                    ? "bg-pink-500/[0.05] transition-colors hover:bg-pink-500/[0.1]"
                    : "transition-colors hover:bg-white/[0.04]"
                }
              >
                <td className="px-6 py-4 font-bold text-white">
                  {row.feature}
                </td>
                <td className="px-6 py-4 font-medium text-slate-100">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B8FF3B]" />
                    <span>{row.vibematch}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-400">
                  <div className="flex items-start gap-2.5">
                    <MinusCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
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
