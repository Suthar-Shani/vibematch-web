"use client";

import { useState, useEffect } from "react";
import {
  Sparkles,
  PhoneCall,
  Video,
  MessageCircle,
  Download,
  RefreshCw,
  Check,
  Shield,
} from "lucide-react";
import { APP_RELEASE, SUPPORTED_LANGUAGES } from "@/lib/site";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";

interface AvatarPreset {
  id: string;
  label: string;
  gender: "Boy" | "Girl";
  bg: string;
  ring: string;
  hair: string;
  skin: string;
  outfit: string;
  vibeLine: string;
  accessory?: "glasses" | "beanie" | "headphones" | "ribbon";
}

const AVATARS: AvatarPreset[] = [
  {
    id: "beanie-boy",
    label: "Midnight Hoodie",
    gender: "Boy",
    bg: "from-amber-400/30 to-orange-500/20",
    ring: "border-amber-400",
    hair: "#1E1B4B",
    skin: "#FDBA74",
    outfit: "#3F6212",
    vibeLine: "Lofi & late night talks",
    accessory: "beanie",
  },
  {
    id: "hoodie-girl",
    label: "Peach Aesthetic",
    gender: "Girl",
    bg: "from-pink-500/30 to-rose-500/20",
    ring: "border-[#FF4D8D]",
    hair: "#581C87",
    skin: "#FED7AA",
    outfit: "#F472B6",
    vibeLine: "Chai, memes & playlists",
    accessory: "ribbon",
  },
  {
    id: "glasses-boy",
    label: "Gamer Bro",
    gender: "Boy",
    bg: "from-cyan-400/30 to-blue-500/20",
    ring: "border-cyan-400",
    hair: "#0F172A",
    skin: "#FDBA74",
    outfit: "#1D4ED8",
    vibeLine: "BGMI, anime & chill",
    accessory: "glasses",
  },
  {
    id: "violet-girl",
    label: "K-Pop Stan",
    gender: "Girl",
    bg: "from-purple-500/30 to-indigo-500/20",
    ring: "border-purple-400",
    hair: "#9333EA",
    skin: "#FDE68A",
    outfit: "#A855F7",
    vibeLine: "Kdramas & voice calls",
    accessory: "headphones",
  },
  {
    id: "curly-girl",
    label: "Indie Soul",
    gender: "Girl",
    bg: "from-emerald-400/30 to-teal-500/20",
    ring: "border-[#B8FF3B]",
    hair: "#27170E",
    skin: "#EA580C",
    outfit: "#EC4899",
    vibeLine: "Foodie & street travel",
  },
  {
    id: "chill-boy",
    label: "Coffee & Code",
    gender: "Boy",
    bg: "from-lime-400/25 to-emerald-500/20",
    ring: "border-[#B8FF3B]",
    hair: "#312E81",
    skin: "#FDBA74",
    outfit: "#0F766E",
    vibeLine: "Find friend & chill",
  },
];

const MOOD_TAGS = [
  "🍕 Food",
  "🎵 Music",
  "🌙 Late Night",
  "🎮 Gaming",
  "🎬 Movies",
  "☕ Chai Talks",
] as const;

const MATCH_FILTERS = [
  { id: "Anyone", label: "Anyone" },
  { id: "Girls", label: "Girls" },
  { id: "Boys", label: "Boys" },
] as const;

const SAMPLE_MATCHES: Record<
  (typeof MATCH_FILTERS)[number]["id"],
  { name: string; avatar: AvatarPreset; badge: string }
> = {
  Anyone: {
    name: "Anonymous Friend",
    avatar: AVATARS[1],
    badge: "Matched in 0.8s",
  },
  Girls: {
    name: "Anonymous Bestie",
    avatar: AVATARS[3],
    badge: "Gender Filter • FREE",
  },
  Boys: {
    name: "Anonymous Homie",
    avatar: AVATARS[2],
    badge: "Gender Filter • FREE",
  },
};

function AvatarPortrait({
  preset,
  size = "md",
}: {
  preset: AvatarPreset;
  size?: "sm" | "md" | "lg";
}) {
  const dimensions =
    size === "lg" ? "h-20 w-20" : size === "md" ? "h-14 w-14" : "h-11 w-11";

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-gradient-to-br ${preset.bg} ${preset.ring} ${dimensions}`}
    >
      <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
        {/* Shoulders / Hoodie */}
        <path
          d="M14 80 C16 58, 26 52, 40 52 C54 52, 64 58, 66 80 Z"
          fill={preset.outfit}
        />
        {/* Back Hair for Girls */}
        {preset.gender === "Girl" && (
          <path
            d="M21 34 C18 48, 19 60, 25 65 L55 65 C61 60, 62 48, 59 34 C57 18, 23 18, 21 34 Z"
            fill={preset.hair}
          />
        )}
        {/* Neck */}
        <rect x="35" y="45" width="10" height="10" rx="4" fill={preset.skin} />
        {/* Face */}
        <circle cx="40" cy="34" r="14" fill={preset.skin} />
        {/* Eyes */}
        <circle cx="35" cy="34" r="2" fill="#0F172A" />
        <circle cx="45" cy="34" r="2" fill="#0F172A" />
        {/* Blush */}
        <circle cx="31" cy="38" r="2.2" fill="#FB7185" opacity="0.55" />
        <circle cx="49" cy="38" r="2.2" fill="#FB7185" opacity="0.55" />
        {/* Smile */}
        <path
          d="M36 40 Q40 44 44 40"
          stroke="#0F172A"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        {/* Front Hair */}
        <path
          d="M25 32 C26 17, 54 17, 55 32 C49 25, 31 25, 25 32 Z"
          fill={preset.hair}
        />
        {/* Accessories */}
        {preset.accessory === "beanie" && (
          <path
            d="M25 27 C27 14, 53 14, 55 27 Z"
            fill="#334155"
          />
        )}
        {preset.accessory === "glasses" && (
          <g stroke="#0F172A" strokeWidth="1.8" fill="none">
            <rect x="30" y="30" width="8" height="7" rx="2" />
            <rect x="42" y="30" width="8" height="7" rx="2" />
            <line x1="38" y1="33" x2="42" y2="33" />
          </g>
        )}
        {preset.accessory === "headphones" && (
          <g>
            <path
              d="M23 35 C23 17, 57 17, 57 35"
              stroke="#E2E8F0"
              strokeWidth="3"
              fill="none"
            />
            <rect x="20" y="29" width="5" height="11" rx="2.5" fill="#FF3B7F" />
            <rect x="55" y="29" width="5" height="11" rx="2.5" fill="#FF3B7F" />
          </g>
        )}
        {preset.accessory === "ribbon" && (
          <circle cx="52" cy="23" r="3.5" fill="#B8FF3B" />
        )}
      </svg>
    </div>
  );
}

/** Interactive Gen Z Avatar, Language & Match Preview widget for the homepage. */
export function VibePicker() {
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarPreset>(AVATARS[0]);
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof MATCH_FILTERS)[number]["id"]>("Anyone");
  const [selectedLangs, setSelectedLangs] = useState<string[]>([
    "English",
    "Hindi",
  ]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([
    "🍕 Food",
    "🎵 Music",
  ]);
  const [matchingState, setMatchingState] = useState<
    "idle" | "searching" | "matched"
  >("idle");
  const [reactionBurst, setReactionBurst] = useState<string | null>(null);

  useEffect(() => {
    if (matchingState !== "searching") return;
    const timer = setTimeout(() => {
      setMatchingState("matched");
    }, 650);
    return () => clearTimeout(timer);
  }, [matchingState]);

  function toggleLang(lang: string) {
    setSelectedLangs((prev) => {
      if (prev.includes(lang)) {
        return prev.length > 1 ? prev.filter((item) => item !== lang) : prev;
      }
      return [...prev, lang];
    });
    setMatchingState("idle");
  }

  function toggleMood(mood: string) {
    setSelectedMoods((prev) => {
      if (prev.includes(mood)) {
        return prev.length > 1 ? prev.filter((item) => item !== mood) : prev;
      }
      return prev.length >= 3 ? [...prev.slice(1), mood] : [...prev, mood];
    });
    setMatchingState("idle");
  }

  function triggerPreviewMatch() {
    setMatchingState("searching");
  }

  function sendReaction(emoji: string) {
    setReactionBurst(emoji);
    setTimeout(() => setReactionBurst(null), 900);
  }

  const matchedPreview = SAMPLE_MATCHES[selectedFilter];

  return (
    <div className="glass-card relative overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:p-10">
      <BorderBeam
        size={280}
        duration={9}
        borderWidth={1.5}
        colorFrom="#FF3B7F"
        colorTo="#B8FF3B"
      />
      {/* Decorative top-right glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#FF3B7F]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#8B5CF6]/15 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#B8FF3B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Interactive Vibe Check</span>
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Build Your Anonymous Vibe Before You Download
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Try picking a 100% free avatar, gender filter, and languages — zero
              face reveal or coins needed.
            </p>
          </div>

          {/* 1. Avatar Picker */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                1. Pick Free Avatar
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                100% FREE • NO PHOTO
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {AVATARS.map((preset) => {
                const active = selectedAvatar.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setSelectedAvatar(preset);
                      setMatchingState("idle");
                    }}
                    className={`group flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 text-center transition-all duration-200 ${
                      active
                        ? "border-[#FF4D8D] bg-pink-500/15 shadow-lg shadow-pink-500/20"
                        : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                    }`}
                  >
                    <AvatarPortrait preset={preset} size="sm" />
                    <span className="line-clamp-1 text-[11px] font-bold text-white">
                      {preset.label.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Gender Match Filter */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                2. Match Preference
              </span>
              <span className="text-[11px] font-bold text-[#B8FF3B]">
                Unlocked Free (No VIP)
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {MATCH_FILTERS.map((filter) => {
                const active = selectedFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => {
                      setSelectedFilter(filter.id);
                      setMatchingState("idle");
                    }}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold transition-all ${
                      active
                        ? "border-[#B8FF3B] bg-[#B8FF3B] text-[#07050F] shadow-md shadow-[#B8FF3B]/25"
                        : "border-white/15 bg-white/5 text-slate-200 hover:border-white/30 hover:bg-white/10"
                    }`}
                  >
                    <span>{filter.label}</span>
                    {active && <Check className="h-3.5 w-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Language Pills */}
          <div>
            <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-wider text-slate-400">
              3. Languages You Speak ({selectedLangs.length} selected)
            </span>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const active = selectedLangs.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLang(lang)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                      active
                        ? "border-purple-400 bg-purple-500/25 text-white shadow-sm shadow-purple-500/25"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {active && <Check className="h-3 w-3 text-[#B8FF3B]" />}
                    <span>{lang}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Vibe Tags */}
          <div>
            <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-wider text-slate-400">
              4. Pick Up To 3 Interests
            </span>
            <div className="flex flex-wrap gap-2">
              {MOOD_TAGS.map((mood) => {
                const active = selectedMoods.includes(mood);
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => toggleMood(mood)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                      active
                        ? "border-pink-400/70 bg-pink-500/20 text-pink-200"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Preview Card */}
        <div className="lg:col-span-5">
          <MagicCard
            mode="orb"
            glowFrom="#FF3B7F"
            glowTo="#8B5CF6"
            glowSize={320}
            glowOpacity={0.28}
            className="rounded-[1.75rem] border border-white/15 bg-[#0A0714] shadow-2xl"
          >
          <div className="relative overflow-hidden rounded-[1.75rem] bg-[#0A0714]/90 p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8FF3B] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B8FF3B]" />
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                  {matchingState === "matched"
                    ? "Live Call Preview"
                    : "Your Vibe Card"}
                </span>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-300">
                HD • ₹0 FREE
              </span>
            </div>

            {matchingState === "matched" ? (
              <div className="animate-screen-in py-5 text-center">
                <div className="relative mx-auto flex w-fit items-center justify-center">
                  <AvatarPortrait preset={matchedPreview.avatar} size="lg" />
                  {reactionBurst && (
                    <span className="animate-bounce absolute -right-4 -top-2 text-2xl">
                      {reactionBurst}
                    </span>
                  )}
                </div>
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#B8FF3B]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[#B8FF3B]">
                  {matchedPreview.badge}
                </span>
                <h3 className="mt-2 text-lg font-black text-white">
                  {matchedPreview.name}
                </h3>
                <p className="text-xs text-slate-400">
                  Speaks {selectedLangs.slice(0, 2).join(" & ")} •{" "}
                  {selectedMoods[0]}
                </p>

                {/* Reaction Bar */}
                <div className="mt-4 flex justify-center gap-2">
                  {["💖", "👋", "🌹", "🔥"].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => sendReaction(emoji)}
                      aria-label={`Send ${emoji} reaction`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base transition-transform hover:scale-115 hover:border-pink-400/50 hover:bg-pink-500/15"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>

                {/* Call Controls Preview */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-[11px] font-bold text-slate-200">
                    <MessageCircle className="h-4 w-4 text-purple-300" />
                    <span>Text First</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 rounded-xl border border-emerald-400/30 bg-emerald-500/15 py-2.5 text-[11px] font-bold text-emerald-300">
                    <PhoneCall className="h-4 w-4" />
                    <span>HD Voice ₹0</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 rounded-xl border border-pink-400/30 bg-pink-500/15 py-2.5 text-[11px] font-bold text-pink-300">
                    <Video className="h-4 w-4" />
                    <span>HD Video ₹0</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-5">
                <div className="flex items-center gap-4">
                  <AvatarPortrait preset={selectedAvatar} size="lg" />
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                      <Shield className="h-3 w-3 text-[#B8FF3B]" />
                      <span>Anonymous User</span>
                    </div>
                    <h3 className="mt-1 truncate text-lg font-black text-white">
                      {selectedAvatar.label}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {selectedAvatar.vibeLine}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Match Filter:</span>
                    <span className="font-extrabold text-[#B8FF3B]">
                      {selectedFilter} (Free)
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Languages:</span>
                    <span className="truncate font-bold text-white">
                      {selectedLangs.join(", ")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Vibes:</span>
                    <span className="truncate font-bold text-pink-300">
                      {selectedMoods.join(" ")}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2.5 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={triggerPreviewMatch}
                disabled={matchingState === "searching"}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-extrabold text-white transition-all hover:border-[#B8FF3B]/60 hover:bg-white/15 disabled:opacity-70"
              >
                <RefreshCw
                  className={`h-4 w-4 text-[#B8FF3B] ${
                    matchingState === "searching" ? "animate-spin" : ""
                  }`}
                />
                <span>
                  {matchingState === "searching"
                    ? "Finding Your Vibe..."
                    : matchingState === "matched"
                      ? "Shuffle Another Preview"
                      : "Preview Vibe Match ✨"}
                </span>
              </button>

              <ShimmerButton
                href={APP_RELEASE.downloadApiPath}
                background="linear-gradient(135deg, #FF3B7F 0%, #9333EA 100%)"
                shimmerColor="#B8FF3B"
                className="w-full gap-2 px-5 py-3.5 text-sm font-extrabold shadow-lg shadow-pink-500/25 hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" />
                <span>Lock This Vibe in App (Free APK)</span>
              </ShimmerButton>
            </div>
          </div>
          </MagicCard>
        </div>
      </div>
    </div>
  );
}
