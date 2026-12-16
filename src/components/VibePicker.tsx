"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  PhoneCall,
  Video,
  MessageCircle,
  RefreshCw,
  Check,
  Shield,
  ArrowRight,
  User,
} from "lucide-react";
import {
  OFFICIAL_AVATARS,
  OFFICIAL_INTERESTS,
  OFFICIAL_LANGUAGES,
  subscribeProfile,
  getClientProfileSnapshot,
  getServerProfileSnapshot,
  saveStoredProfile,
  type VibeProfile,
  type UserGender,
  type TargetGender,
} from "@/lib/vibematch-profile";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const USER_GENDERS: { id: UserGender; label: string }[] = [
  { id: "male", label: "Male" },
  { id: "female", label: "Female" },
  { id: "other", label: "Other" },
];

const MATCH_FILTERS: { id: TargetGender; label: string }[] = [
  { id: "any", label: "Anyone" },
  { id: "female", label: "Girls" },
  { id: "male", label: "Boys" },
  { id: "other", label: "Other" },
];

const SAMPLE_MATCHES: Record<
  TargetGender,
  { name: string; avatarIdx: number; badge: string }
> = {
  any: {
    name: "Anonymous Friend",
    avatarIdx: 4,
    badge: "Matched in 0.8s",
  },
  female: {
    name: "Anonymous Bestie",
    avatarIdx: 5,
    badge: "Gender Filter • FREE",
  },
  male: {
    name: "Anonymous Homie",
    avatarIdx: 2,
    badge: "Gender Filter • FREE",
  },
  other: {
    name: "Anonymous Pal",
    avatarIdx: 6,
    badge: "Gender Filter • FREE",
  },
};

/** Interactive Gen Z Profile, Avatar, Gender & Match Preview widget synced with /app. */
export function VibePicker() {
  const router = useRouter();
  const profile = useSyncExternalStore(
    subscribeProfile,
    getClientProfileSnapshot,
    getServerProfileSnapshot
  );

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

  function updateProfile(patch: Partial<VibeProfile>) {
    saveStoredProfile({
      ...profile,
      ...patch,
    });
    setMatchingState("idle");
  }

  function toggleLang(lang: string) {
    const next = profile.languages.includes(lang)
      ? profile.languages.length > 1
        ? profile.languages.filter((item) => item !== lang)
        : profile.languages
      : [...profile.languages, lang];
    updateProfile({ languages: next });
  }

  function toggleMood(mood: string) {
    const next = profile.interests.includes(mood)
      ? profile.interests.length > 1
        ? profile.interests.filter((item) => item !== mood)
        : profile.interests
      : profile.interests.length >= 3
        ? [...profile.interests.slice(1), mood]
        : [...profile.interests, mood];
    updateProfile({ interests: next });
  }

  function triggerPreviewMatch() {
    setMatchingState("searching");
  }

  function sendReaction(emoji: string) {
    setReactionBurst(emoji);
    setTimeout(() => setReactionBurst(null), 900);
  }

  const selectedAvatar =
    OFFICIAL_AVATARS[profile.avatarId] || OFFICIAL_AVATARS[0];
  const boysAvatars = OFFICIAL_AVATARS.filter((a) => a.group === "boys");
  const girlsAvatars = OFFICIAL_AVATARS.filter((a) => a.group === "girls");
  const matchedPreview = SAMPLE_MATCHES[profile.targetGender] || SAMPLE_MATCHES.any;
  const matchedAvatar =
    OFFICIAL_AVATARS[matchedPreview.avatarIdx] || OFFICIAL_AVATARS[4];

  const displayName = profile.name.trim() || "Anonymous";
  const displayBio = profile.bio.trim() || "Find Friend and Chill";
  const genderLabel =
    USER_GENDERS.find((g) => g.id === profile.gender)?.label || "Male";

  return (
    <div className="glass-card relative overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:p-10">
      <BorderBeam
        size={280}
        duration={9}
        borderWidth={1.5}
        colorFrom="#FF3B7F"
        colorTo="#B8FF3B"
      />
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#FF3B7F]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#8B5CF6]/15 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8FF3B]/30 bg-[#B8FF3B]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#B8FF3B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Interactive Vibe Check</span>
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Build Your Anonymous Vibe Before You Connect
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Set your name, gender, 100% free avatar &amp; languages here — saved
              live for{" "}
              <Link
                href="/app"
                className="font-bold text-[#B8FF3B] underline underline-offset-4"
              >
                Live Web Match
              </Link>
              .
            </p>
          </div>

          {/* 1. Official 8 Avatar Picker (Boys & Girls) */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                1. Choose Free Avatar
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                100% FREE • NO PHOTO
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2.5">
                <p className="mb-2 text-[11px] font-bold text-slate-300">
                  👦 Boys
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {boysAvatars.map((preset) => {
                    const active = profile.avatarId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => updateProfile({ avatarId: preset.id })}
                        aria-label={preset.label}
                        aria-pressed={active}
                        className={`group flex flex-col items-center justify-center rounded-xl border p-1.5 transition-all duration-200 ${
                          active
                            ? "border-[#FF4D8D] bg-pink-500/20 shadow-lg shadow-pink-500/20"
                            : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                        }`}
                      >
                        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/20">
                          <Image
                            src={preset.src}
                            alt={preset.label}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2.5">
                <p className="mb-2 text-[11px] font-bold text-slate-300">
                  👧 Girls
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {girlsAvatars.map((preset) => {
                    const active = profile.avatarId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => updateProfile({ avatarId: preset.id })}
                        aria-label={preset.label}
                        aria-pressed={active}
                        className={`group flex flex-col items-center justify-center rounded-xl border p-1.5 transition-all duration-200 ${
                          active
                            ? "border-[#FF4D8D] bg-pink-500/20 shadow-lg shadow-pink-500/20"
                            : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                        }`}
                      >
                        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/20">
                          <Image
                            src={preset.src}
                            alt={preset.label}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Your Info & Gender */}
          <div className="space-y-3">
            <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-400">
              2. Your Info &amp; Gender
            </span>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Your Name</span>
                <input
                  type="text"
                  maxLength={24}
                  value={profile.name}
                  onChange={(e) => updateProfile({ name: e.target.value })}
                  placeholder="Your name (e.g. Anonymous)"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-[#FF4D8D] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="sr-only">Your Bio</span>
                <input
                  type="text"
                  maxLength={60}
                  value={profile.bio}
                  onChange={(e) => updateProfile({ bio: e.target.value })}
                  placeholder="Bio (e.g. Find Friend and Chill)"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF4D8D] focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <User className="h-3.5 w-3.5 text-pink-400" />
                <span>I am:</span>
              </span>
              {USER_GENDERS.map((g) => {
                const active = profile.gender === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => updateProfile({ gender: g.id })}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                      active
                        ? "border-[#FF4D8D] bg-[#FF3B7F] text-white shadow-md shadow-pink-500/25"
                        : "border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:bg-white/10"
                    }`}
                  >
                    <span>{g.label}</span>
                    {active && <Check className="h-3 w-3" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Gender Match Filter */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                3. Match Preference
              </span>
              <span className="text-[11px] font-bold text-[#B8FF3B]">
                Unlocked Free (No VIP)
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {MATCH_FILTERS.map((filter) => {
                const active = profile.targetGender === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => updateProfile({ targetGender: filter.id })}
                    aria-pressed={active}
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

          {/* 4. Language Pills */}
          <div>
            <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-wider text-slate-400">
              4. Languages You Speak ({profile.languages.length} selected)
            </span>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_LANGUAGES.map((lang) => {
                const active = profile.languages.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLang(lang)}
                    aria-pressed={active}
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

          {/* 5. Interests */}
          <div>
            <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-wider text-slate-400">
              5. Interests (up to 3)
            </span>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_INTERESTS.map((mood) => {
                const active = profile.interests.includes(mood);
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => toggleMood(mood)}
                    aria-pressed={active}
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
        <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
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
                    <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#B8FF3B]">
                      <Image
                        src={matchedAvatar.src}
                        alt={matchedAvatar.label}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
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
                    Matched with {displayName} ({genderLabel}) •{" "}
                    {profile.languages.slice(0, 2).join(" & ")}
                  </p>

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
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#FF4D8D]">
                      <Image
                        src={selectedAvatar.src}
                        alt={selectedAvatar.label}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                        <Shield className="h-3 w-3 text-[#B8FF3B]" />
                        <span>
                          {genderLabel} • {selectedAvatar.label}
                        </span>
                      </div>
                      <h3 className="mt-1 truncate text-lg font-black text-white">
                        {displayName}
                      </h3>
                      <p className="truncate text-xs text-slate-400">
                        {displayBio}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Your Gender:</span>
                      <span className="font-bold text-pink-300">
                        {genderLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Match Filter:</span>
                      <span className="font-extrabold text-[#B8FF3B]">
                        {
                          MATCH_FILTERS.find(
                            (f) => f.id === profile.targetGender
                          )?.label
                        }{" "}
                        (Free)
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Languages:</span>
                      <span className="truncate font-bold text-white">
                        {profile.languages.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Interests:</span>
                      <span className="truncate font-bold text-pink-300">
                        {profile.interests.join(" ")}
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
                  type="button"
                  onClick={() => router.push("/app")}
                  background="linear-gradient(135deg, #FF3B7F 0%, #9333EA 100%)"
                  shimmerColor="#B8FF3B"
                  className="w-full gap-2 px-5 py-3.5 text-sm font-extrabold shadow-lg shadow-pink-500/25 hover:scale-[1.02]"
                >
                  <span>Start Live Web Match</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
              </div>
            </div>
          </MagicCard>
        </div>
      </div>
    </div>
  );
}
