"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Columns2,
  Download,
  ImagePlus,
  Loader2,
  Maximize2,
  MessageCircle,
  Mic,
  MicOff,
  Minimize2,
  PhoneCall,
  PhoneIncoming,
  PhoneOff,
  PictureInPicture2,
  RefreshCw,
  Send,
  Server,
  Sparkles,
  Video,
  VideoOff,
  X,
} from "lucide-react";
import {
  compressImageToVibePayload,
  parseAvatarSync,
  parseCamState,
  parseChatImage,
} from "@/lib/chat-media";
import {
  DEFAULT_SOCKET_URL,
  getClientProfileSnapshot,
  getClientSocketUrlSnapshot,
  getServerProfileSnapshot,
  getServerSocketUrlSnapshot,
  OFFICIAL_AVATARS,
  OFFICIAL_INTERESTS,
  OFFICIAL_LANGUAGES,
  saveStoredProfile,
  saveStoredSocketUrl,
  STATIC_DEFAULT_PROFILE,
  subscribeProfile,
  subscribeSocketUrl,
  type TargetGender,
  type UserGender,
  type VibeProfile,
} from "@/lib/vibematch-profile";
import { useVibeSocket } from "@/hooks/useVibeSocket";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Particles } from "@/components/ui/particles";

type ScreenView = "home" | "edit";

const TARGET_GENDER_OPTIONS: { id: TargetGender; label: string }[] = [
  { id: "any", label: "Anyone" },
  { id: "female", label: "Female" },
  { id: "male", label: "Male" },
  { id: "other", label: "Other" },
];

const USER_GENDER_OPTIONS: { id: UserGender; label: string }[] = [
  { id: "male", label: "Male" },
  { id: "female", label: "Female" },
  { id: "other", label: "Other" },
];

const QUICK_ICEBREAKERS = [
  "Hey! 👋",
  "How's your day going?",
  "Wanna hop on a quick call?",
];

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export function WebMatchApp() {
  const profile = useSyncExternalStore(
    subscribeProfile,
    getClientProfileSnapshot,
    getServerProfileSnapshot
  );
  const socketUrl = useSyncExternalStore(
    subscribeSocketUrl,
    getClientSocketUrlSnapshot,
    getServerSocketUrlSnapshot
  );

  const [draft, setDraft] = useState<VibeProfile>(STATIC_DEFAULT_PROFILE);
  const [serverInput, setServerInput] = useState<string>("");
  const [showServerConfig, setShowServerConfig] = useState(false);
  const [view, setView] = useState<ScreenView>("home");
  const [chatInput, setChatInput] = useState("");
  const [callSeconds, setCallSeconds] = useState(0);
  const [showInCallChat, setShowInCallChat] = useState(false);
  const [callLayout, setCallLayout] = useState<"split" | "pip">("split");
  const [videoFit, setVideoFit] = useState<"contain" | "cover">("contain");
  const [pendingImage, setPendingImage] = useState<{
    payload: string;
    previewUrl: string;
  } | null>(null);
  const [isCompressingImage, setIsCompressingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  const {
    connectionState,
    onlineCount,
    matchStatus,
    statusMessage,
    limitNotice,
    peer,
    peerAvatarId,
    messages,
    peerTyping,
    callStatus,
    callType,
    incomingCall,
    localStream,
    remoteStream,
    isMicMuted,
    isCameraOff,
    peerCameraOff,
    hasRemoteVideo,
    reactions,
    mediaError,
    findMatch,
    leaveMatch,
    sendMessage,
    notifyTyping,
    initiateCall,
    acceptCall,
    rejectCall,
    endCall,
    toggleMic,
    toggleCamera,
    sendReaction,
    clearMediaError,
  } = useVibeSocket(socketUrl, profile.userId, profile.avatarId);

  const activeAvatar =
    OFFICIAL_AVATARS[profile.avatarId] || OFFICIAL_AVATARS[0];
  const peerAvatar =
    peerAvatarId !== null ? OFFICIAL_AVATARS[peerAvatarId] ?? null : null;
  const showRemoteVideoFeed =
    callType === "video" &&
    Boolean(remoteStream) &&
    hasRemoteVideo &&
    !peerCameraOff &&
    callStatus === "active";
  const showLocalVideoFeed =
    callType === "video" && Boolean(localStream) && !isCameraOff;
  const videoObjectClass =
    videoFit === "cover" ? "object-cover" : "object-contain";
  const draftAvatar = OFFICIAL_AVATARS[draft.avatarId] || OFFICIAL_AVATARS[0];
  const boyAvatars = OFFICIAL_AVATARS.filter((a) => a.group === "boys");
  const girlAvatars = OFFICIAL_AVATARS.filter((a) => a.group === "girls");

  function attachRemoteVideo(el: HTMLVideoElement | null) {
    remoteVideoRef.current = el;
    if (el && remoteStream && el.srcObject !== remoteStream) {
      el.srcObject = remoteStream;
    }
  }

  function attachLocalVideo(el: HTMLVideoElement | null) {
    localVideoRef.current = el;
    if (el && localStream && el.srcObject !== localStream) {
      el.srcObject = localStream;
    }
  }

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
    if (remoteAudioRef.current && remoteStream) {
      remoteAudioRef.current.srcObject = remoteStream;
    }
  }, [remoteStream, callStatus]);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream, callStatus, isCameraOff]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, peerTyping]);

  useEffect(() => {
    if (callStatus !== "active") {
      return;
    }
    const startedAt = Date.now();
    const interval = setInterval(() => {
      setCallSeconds(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [callStatus]);

  function openEditProfile() {
    setDraft(profile);
    setView("edit");
  }

  function handleSaveProfile() {
    const cleaned: VibeProfile = {
      ...draft,
      userId: profile.userId || draft.userId,
      name: draft.name.trim() || "Anonymous",
      bio: draft.bio.trim() || "Find Friend and Chill",
      languages:
        draft.languages.length > 0 ? draft.languages : ["English", "Hindi"],
    };
    saveStoredProfile(cleaned);
    setView("home");
  }

  function handleTargetGenderChange(targetGender: TargetGender) {
    const updated = { ...profile, targetGender };
    setDraft(updated);
    saveStoredProfile(updated);
  }

  function toggleDraftLanguage(lang: string) {
    setDraft((prev) => {
      const exists = prev.languages.includes(lang);
      if (exists) {
        return prev.languages.length > 1
          ? { ...prev, languages: prev.languages.filter((l) => l !== lang) }
          : prev;
      }
      return { ...prev, languages: [...prev.languages, lang] };
    });
  }

  function toggleDraftInterest(interest: string) {
    setDraft((prev) => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return {
          ...prev,
          interests: prev.interests.filter((i) => i !== interest),
        };
      }
      if (prev.interests.length >= 3) {
        return { ...prev, interests: [...prev.interests.slice(1), interest] };
      }
      return { ...prev, interests: [...prev.interests, interest] };
    });
  }

  function handleSaveServerUrl() {
    const next = serverInput.trim().replace(/\/+$/, "") || DEFAULT_SOCKET_URL;
    setServerInput(next);
    saveStoredSocketUrl(next);
    setShowServerConfig(false);
  }

  function handleSendChat(e: React.FormEvent) {
    e.preventDefault();
    if (pendingImage) {
      sendMessage(pendingImage.payload);
      setPendingImage(null);
    }
    if (chatInput.trim()) {
      sendMessage(chatInput);
      setChatInput("");
    }
  }

  async function processImageFile(file: File) {
    if (!file.type.startsWith("image/")) {
      setImageError("Please select an image file.");
      return;
    }
    setImageError(null);
    setIsCompressingImage(true);
    try {
      const result = await compressImageToVibePayload(file);
      setPendingImage(result);
    } catch (err) {
      setImageError(
        err instanceof Error ? err.message : "Failed to prepare image."
      );
    } finally {
      setIsCompressingImage(false);
    }
  }

  async function handleImagePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    await processImageFile(file);
  }

  async function handleChatPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          await processImageFile(file);
          return;
        }
      }
    }
  }

  function handleSendPendingImage() {
    if (!pendingImage) return;
    sendMessage(pendingImage.payload);
    setPendingImage(null);
  }

  function handleLeaveMatch() {
    setPendingImage(null);
    setLightboxSrc(null);
    setImageError(null);
    leaveMatch();
  }

  const isInMatchRoom =
    matchStatus === "matched" || matchStatus === "peer_left";
  const isInFullScreenCall =
    isInMatchRoom && (callStatus === "ringing" || callStatus === "active");

  return (
    <div className="relative flex min-h-0 w-full flex-1 flex-col bg-[#07050F]">
      {/* Hidden audio sink for audio-only WebRTC calls */}
      <audio ref={remoteAudioRef} autoPlay playsInline className="hidden" />
      {/* Shared hidden image picker for ephemeral chat */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        aria-label="Upload chat image"
        className="hidden"
        onChange={handleImagePick}
      />

      {/* Full-Screen Image Lightbox Modal */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D091A] p-2 shadow-2xl"
          >
            <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
              <a
                href={lightboxSrc}
                download="vibematch-photo.jpg"
                aria-label="Download image"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md hover:bg-black"
              >
                <Download className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setLightboxSrc(null)}
                aria-label="Close image preview"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md hover:bg-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxSrc}
              alt="Shared chat photo"
              className="max-h-[85dvh] max-w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}

      {/* 1. FULL-SCREEN CALL VIEW (True 100dvh viewport on mobile & desktop) */}
      {isInFullScreenCall ? (
        <div className="fixed inset-0 z-50 flex h-dvh w-screen flex-col overflow-hidden bg-[#05030B]">
          {/* Ambient Neon Glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,59,127,0.18),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(139,92,246,0.18),transparent_45%)]" />

          {/* Top Call Bar */}
          <div className="relative z-20 flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#0A0714]/85 px-3 py-3 backdrop-blur-xl sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#B8FF3B]/50 bg-gradient-to-br from-[#FF3B7F]/30 to-[#8B5CF6]/30 text-sm font-black text-white uppercase sm:h-10 sm:w-10">
                {peerAvatar ? (
                  <Image
                    src={peerAvatar.src}
                    alt={peer?.name || peerAvatar.label}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                ) : (
                  peer?.name?.slice(0, 1) || "A"
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-black text-white sm:text-base">
                    {peer?.name || "Anonymous"}
                  </span>
                  <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-300">
                    HD • FREE
                  </span>
                </div>
                <p className="truncate text-xs font-semibold text-[#B8FF3B]">
                  {callStatus === "ringing"
                    ? "Ringing..."
                    : `${callType === "video" ? "Video Call" : "Voice Call"} • ${formatDuration(callSeconds)}`}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {callType === "video" && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setCallLayout((prev) => (prev === "split" ? "pip" : "split"))
                    }
                    aria-label={
                      callLayout === "split"
                        ? "Switch to PiP view"
                        : "Switch to Side-by-Side view"
                    }
                    title={
                      callLayout === "split"
                        ? "Switch to PiP view"
                        : "Switch to Side-by-Side view"
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 text-xs font-bold text-white transition-colors hover:bg-white/15"
                  >
                    {callLayout === "split" ? (
                      <PictureInPicture2 className="h-4 w-4 text-[#B8FF3B]" />
                    ) : (
                      <Columns2 className="h-4 w-4 text-[#B8FF3B]" />
                    )}
                    <span className="hidden sm:inline">
                      {callLayout === "split" ? "PiP" : "Side-by-Side"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setVideoFit((prev) =>
                        prev === "contain" ? "cover" : "contain"
                      )
                    }
                    aria-label={
                      videoFit === "contain"
                        ? "Fill video frame"
                        : "Fit whole video"
                    }
                    title={
                      videoFit === "contain"
                        ? "Fill video frame"
                        : "Fit whole video"
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 text-xs font-bold text-white transition-colors hover:bg-white/15"
                  >
                    {videoFit === "contain" ? (
                      <Maximize2 className="h-3.5 w-3.5" />
                    ) : (
                      <Minimize2 className="h-3.5 w-3.5" />
                    )}
                    <span className="hidden md:inline">
                      {videoFit === "contain" ? "Fill" : "Fit"}
                    </span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setShowInCallChat((prev) => !prev)}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-extrabold transition-colors sm:px-4 ${showInCallChat
                    ? "border-[#B8FF3B] bg-[#B8FF3B] text-[#07050F]"
                    : "border-white/15 bg-white/10 text-white hover:bg-white/15"
                  }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat</span>
              </button>
            </div>
          </div>

          {/* Media Error Banner */}
          {mediaError && (
            <div className="relative z-20 flex shrink-0 items-center justify-between bg-rose-500/20 px-4 py-2 text-xs font-semibold text-rose-200 sm:px-6">
              <span className="truncate">{mediaError}</span>
              <button
                type="button"
                onClick={clearMediaError}
                aria-label="Dismiss media error"
                className="shrink-0 pl-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Main Call Stage + Responsive Slide-Over Chat */}
          <div className="relative flex min-h-0 flex-1 overflow-hidden">
            {/* Video / Voice Stage */}
            <div className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden p-2 sm:p-4">
              {callType === "video" && callLayout === "split" ? (
                /* SIDE-BY-SIDE SPLIT VIEW (Equal Partner + You tiles, uncropped by default) */
                <div className="grid h-full min-h-0 w-full min-w-0 grid-cols-1 grid-rows-2 gap-2.5 sm:gap-4 md:grid-cols-2 md:grid-rows-1">
                  {/* Partner Tile */}
                  <div className="relative min-h-0 min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0C0818] shadow-2xl sm:rounded-3xl">
                    {showRemoteVideoFeed ? (
                      <video
                        ref={attachRemoteVideo}
                        autoPlay
                        playsInline
                        className={`absolute inset-0 h-full w-full bg-black ${videoObjectClass}`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                        <div className="relative flex h-32 w-32 items-center justify-center sm:h-44 sm:w-44">
                          <span className="animate-radar-ripple absolute inset-0 rounded-full border-2 border-[#FF3B7F]/45" />
                          <span
                            className="animate-radar-ripple absolute inset-3 rounded-full border border-[#B8FF3B]/35"
                            style={{ animationDelay: "0.8s" }}
                          />
                          <div className="relative z-10 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-[3px] border-[#B8FF3B] bg-gradient-to-br from-[#FF3B7F]/35 to-[#8B5CF6]/35 text-2xl font-black text-white uppercase shadow-xl sm:h-24 sm:w-24 sm:text-3xl">
                            {peerAvatar ? (
                              <Image
                                src={peerAvatar.src}
                                alt={peer?.name || peerAvatar.label}
                                fill
                                sizes="96px"
                                className="object-cover"
                              />
                            ) : (
                              peer?.name?.slice(0, 1) || "A"
                            )}
                          </div>
                        </div>
                        <span className="mt-2 rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[11px] font-bold text-[#B8FF3B]">
                          {callStatus === "ringing"
                            ? "Calling partner..."
                            : peerCameraOff || !hasRemoteVideo
                              ? "Avatar Mode"
                              : "Connected"}
                        </span>
                      </div>
                    )}

                    <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                      <span>{peer?.name || "Partner"}</span>
                      <span className="text-[10px] font-extrabold text-[#B8FF3B]">
                        {showRemoteVideoFeed ? "LIVE" : "AVATAR"}
                      </span>
                    </div>
                  </div>

                  {/* Your Tile (Live Cam OR Your Avatar Mode) */}
                  <div className="relative min-h-0 min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0C0818] shadow-2xl sm:rounded-3xl">
                    {showLocalVideoFeed ? (
                      <video
                        ref={attachLocalVideo}
                        autoPlay
                        muted
                        playsInline
                        className={`absolute inset-0 h-full w-full -scale-x-100 bg-black ${videoObjectClass}`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                        <div className="relative flex h-32 w-32 items-center justify-center sm:h-44 sm:w-44">
                          <span className="animate-radar-ripple absolute inset-0 rounded-full border border-purple-400/40" />
                          <div className="relative z-10 h-20 w-20 overflow-hidden rounded-full border-[3px] border-[#FF4D8D] bg-white/10 shadow-xl sm:h-24 sm:w-24">
                            <Image
                              src={activeAvatar.src}
                              alt={activeAvatar.label}
                              fill
                              sizes="96px"
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-pink-400/35 bg-pink-500/15 px-3 py-0.5 text-[11px] font-bold text-pink-200">
                          <Sparkles className="h-3 w-3" />
                          <span>Avatar Mode (Camera Off)</span>
                        </span>
                      </div>
                    )}

                    <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                      <span>{profile.name} (You)</span>
                      {isMicMuted && (
                        <span className="text-[10px] font-extrabold text-amber-300">
                          MUTED
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* PIP OR AUDIO CALL STAGE */
                <div className="relative flex h-full min-h-0 w-full min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0C0818] sm:rounded-3xl">
                  {showRemoteVideoFeed ? (
                    <video
                      ref={attachRemoteVideo}
                      autoPlay
                      playsInline
                      className={`absolute inset-0 h-full w-full bg-black ${videoObjectClass}`}
                    />
                  ) : (
                    <div className="relative flex flex-col items-center justify-center text-center">
                      <div className="relative flex h-48 w-48 items-center justify-center sm:h-64 sm:w-64">
                        <span className="animate-radar-ripple absolute inset-0 rounded-full border-2 border-[#FF3B7F]/50" />
                        <span
                          className="animate-radar-ripple absolute inset-4 rounded-full border border-[#B8FF3B]/40"
                          style={{ animationDelay: "0.8s" }}
                        />
                        <span className="absolute inset-8 rounded-full border border-white/10 bg-white/[0.03]" />
                        <div className="relative z-10 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-[3px] border-[#B8FF3B] bg-gradient-to-br from-[#FF3B7F]/35 to-[#8B5CF6]/35 text-3xl font-black text-white uppercase shadow-2xl shadow-pink-500/30 sm:h-28 sm:w-28 sm:text-4xl">
                          {peerAvatar ? (
                            <Image
                              src={peerAvatar.src}
                              alt={peer?.name || peerAvatar.label}
                              fill
                              sizes="112px"
                              className="object-cover"
                            />
                          ) : (
                            peer?.name?.slice(0, 1) || "A"
                          )}
                        </div>
                      </div>
                      <h2 className="mt-4 text-xl font-black text-white sm:text-2xl">
                        {peer?.name || "Anonymous"}
                      </h2>
                      <p className="mt-1 text-sm font-bold text-[#B8FF3B]">
                        {callStatus === "ringing"
                          ? "Calling partner..."
                          : callType === "video"
                            ? "Avatar Mode"
                            : `Connected • ${formatDuration(callSeconds)}`}
                      </p>
                    </div>
                  )}

                  {/* Local PiP (Mirrored Video OR Your Avatar Card when in Avatar Mode) */}
                  {callType === "video" && (
                    <div className="absolute right-3 top-3 z-20 aspect-[3/4] w-24 overflow-hidden rounded-2xl border-2 border-white/30 bg-[#120C24] shadow-2xl sm:right-5 sm:top-5 sm:w-32">
                      {showLocalVideoFeed ? (
                        <video
                          ref={attachLocalVideo}
                          autoPlay
                          muted
                          playsInline
                          className="h-full w-full -scale-x-100 object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-2 text-center">
                          <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#FF4D8D] sm:h-14 sm:w-14">
                            <Image
                              src={activeAvatar.src}
                              alt={activeAvatar.label}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <span className="text-[10px] font-bold text-pink-200">
                            Avatar
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Floating Live Reactions */}
              <div className="pointer-events-none absolute bottom-4 right-5 z-20 flex flex-col gap-1.5 sm:bottom-6 sm:right-8">
                {reactions.map((r) => (
                  <span
                    key={r.id}
                    className="animate-bounce text-3xl drop-shadow-lg sm:text-4xl"
                  >
                    {r.emoji}
                  </span>
                ))}
              </div>
            </div>

            {/* Responsive In-Call Chat Drawer (Overlay on Mobile, Side Panel on Desktop) */}
            {showInCallChat && (
              <div className="absolute inset-0 z-30 flex flex-col border-l border-white/10 bg-[#0B0717]/95 backdrop-blur-xl sm:static sm:w-88">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                    In-Call Chat
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowInCallChat(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
                  {messages.map((msg) => {
                    if (
                      parseAvatarSync(msg.text) !== null ||
                      parseCamState(msg.text) !== null
                    ) {
                      return null;
                    }
                    if (msg.sender === "system") {
                      return (
                        <p
                          key={msg.id}
                          className="text-center text-[11px] text-slate-500"
                        >
                          {msg.text}
                        </p>
                      );
                    }
                    const imgSrc = parseChatImage(msg.text);
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"
                          }`}
                      >
                        {imgSrc ? (
                          <button
                            type="button"
                            onClick={() => setLightboxSrc(imgSrc)}
                            className="max-w-[78%] overflow-hidden rounded-2xl border border-white/15 bg-black/30 p-1"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imgSrc}
                              alt="Shared chat photo"
                              className="max-h-40 rounded-xl object-cover"
                            />
                          </button>
                        ) : (
                          <div
                            className={`max-w-[82%] rounded-2xl px-3 py-2 text-xs ${msg.sender === "me"
                                ? "bg-gradient-to-r from-[#FF3B7F] to-[#9333EA] text-white"
                                : "border border-white/10 bg-white/10 text-slate-100"
                              }`}
                          >
                            {msg.text}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <div ref={chatEndRef} />
                </div>
                {pendingImage && (
                  <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-white/5 px-3 py-2">
                    <div className="flex items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pendingImage.previewUrl}
                        alt="Pending upload"
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <span className="text-[11px] font-bold text-[#B8FF3B]">
                        Ready to send
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPendingImage(null)}
                      aria-label="Remove pending image"
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <form
                  onSubmit={handleSendChat}
                  className="flex gap-2 border-t border-white/10 p-3"
                >
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    aria-label="Attach image"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:text-white"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                  </button>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => {
                      setChatInput(e.target.value);
                      notifyTyping(e.target.value.length > 0);
                    }}
                    onPaste={handleChatPaste}
                    placeholder="Message..."
                    className="flex-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-[#FF4D8D] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF3B7F] text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Bottom Responsive Call Dock (Never Clips on Mobile) */}
          <div className="relative z-20 flex shrink-0 flex-col items-center gap-2.5 border-t border-white/10 bg-[#0A0714]/90 px-3 py-3 backdrop-blur-xl sm:flex-row sm:justify-center sm:gap-3 sm:px-6 sm:py-4">
            {/* Reactions Strip */}
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1">
              {["💖", "👋", "🌹", "🔥"].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => sendReaction(emoji)}
                  aria-label={`Send ${emoji} reaction`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-base transition-transform hover:scale-125 hover:bg-white/10 sm:h-9 sm:w-9 sm:text-lg"
                >
                  {emoji}
                </button>
              ))}
            </div>

            {/* Main Single-Row Call Controls */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={toggleMic}
                aria-label={isMicMuted ? "Unmute mic" : "Mute mic"}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all sm:h-12 sm:w-12 ${isMicMuted
                    ? "border-amber-400/50 bg-amber-500/20 text-amber-200"
                    : "border-white/15 bg-white/10 text-white hover:bg-white/15"
                  }`}
              >
                {isMicMuted ? (
                  <MicOff className="h-5 w-5" />
                ) : (
                  <Mic className="h-5 w-5" />
                )}
              </button>

              {callType === "video" && (
                <button
                  type="button"
                  onClick={toggleCamera}
                  aria-label={
                    isCameraOff
                      ? "Turn camera on (Exit Avatar Mode)"
                      : "Switch to Avatar Mode (Camera off)"
                  }
                  title={
                    isCameraOff
                      ? "Turn camera on"
                      : "Avatar Mode (Camera off)"
                  }
                  className={`inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border px-3.5 text-xs font-extrabold transition-all sm:h-12 ${isCameraOff
                      ? "border-[#FF4D8D]/60 bg-[#FF3B7F]/20 text-pink-200"
                      : "border-white/15 bg-white/10 text-white hover:bg-white/15"
                    }`}
                >
                  {isCameraOff ? (
                    <>
                      <VideoOff className="h-4 w-4 sm:h-5 sm:w-5" />
                      <span className="hidden sm:inline">Avatar On</span>
                    </>
                  ) : (
                    <>
                      <Video className="h-4 w-4 sm:h-5 sm:w-5" />
                      <span className="hidden sm:inline">Avatar</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={endCall}
                aria-label="End Call"
                className="flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-rose-500 px-5 text-sm font-black text-white shadow-lg shadow-rose-500/30 transition-transform hover:scale-105 hover:bg-rose-600 sm:h-12 sm:px-6"
              >
                <PhoneOff className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>End Call</span>
              </button>
            </div>
          </div>
        </div>
      ) : isInMatchRoom ? (
        /* 2. FULL-PAGE CHAT SCREEN (True 100dvh viewport on mobile & desktop) */
        <div className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#07050F]">
          {/* Full-Width Partner Top Bar */}
          <div className="shrink-0 border-b border-white/10 bg-[#0D091A]/95 px-3 py-3 backdrop-blur-xl sm:px-8 sm:py-3.5">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 sm:gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#B8FF3B]/60 bg-gradient-to-br from-[#FF3B7F]/30 to-[#8B5CF6]/30 text-sm font-black text-white uppercase sm:h-11 sm:w-11 sm:text-base">
                  {peerAvatar ? (
                    <Image
                      src={peerAvatar.src}
                      alt={peer?.name || peerAvatar.label}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  ) : (
                    peer?.name?.slice(0, 1) || "A"
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <h1 className="truncate text-sm font-black text-white sm:text-lg">
                      {peer?.name || "Anonymous"}
                    </h1>
                    <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#B8FF3B]">
                      {peer?.gender || "match"}
                    </span>
                  </div>
                  <p className="truncate text-[11px] font-semibold text-emerald-300 sm:text-xs">
                    {matchStatus === "peer_left"
                      ? "Partner disconnected"
                      : peerTyping
                        ? "Typing..."
                        : "HD • FREE • Online"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                {matchStatus === "matched" && (
                  <>
                    <button
                      type="button"
                      onClick={() => initiateCall("audio")}
                      aria-label="Start Voice Call"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 transition-transform hover:scale-105 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs sm:font-extrabold"
                    >
                      <PhoneCall className="h-4 w-4" />
                      <span className="hidden sm:inline">Voice Call</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => initiateCall("video")}
                      aria-label="Start Video Call"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pink-400/40 bg-pink-500/15 text-pink-200 transition-transform hover:scale-105 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs sm:font-extrabold"
                    >
                      <Video className="h-4 w-4" />
                      <span className="hidden sm:inline">Video Call</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => findMatch(profile)}
                  className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/10 sm:inline-flex"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Next</span>
                </button>

                <button
                  type="button"
                  onClick={handleLeaveMatch}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-300 hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200 sm:px-3.5"
                >
                  Leave
                </button>
              </div>
            </div>
          </div>

          {/* Incoming Call Banner */}
          {callStatus === "incoming" && incomingCall && (
            <div className="border-b border-emerald-400/35 bg-emerald-500/15 px-4 py-3.5 sm:px-8">
              <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <PhoneIncoming className="h-5 w-5 animate-bounce text-[#B8FF3B]" />
                  <div>
                    <p className="text-sm font-black text-white">
                      Incoming {incomingCall.callType} call from{" "}
                      {incomingCall.callerName}
                    </p>
                    <p className="text-xs text-emerald-200">
                      100% Free HD Call • Tap Accept to join full-screen call
                    </p>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={rejectCall}
                    className="rounded-full bg-rose-500/80 px-4 py-2 text-xs font-extrabold text-white hover:bg-rose-600"
                  >
                    Decline
                  </button>
                  <button
                    type="button"
                    onClick={acceptCall}
                    className="rounded-full bg-[#B8FF3B] px-5 py-2 text-xs font-black text-[#07050F] shadow-md hover:scale-105"
                  >
                    Accept Call
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Media Permission Error */}
          {mediaError && (
            <div className="flex items-center justify-between bg-rose-500/20 px-6 py-2.5 text-xs font-semibold text-rose-200">
              <span>{mediaError}</span>
              <button
                type="button"
                onClick={clearMediaError}
                aria-label="Dismiss error"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Full-Page Scrollable Messages Area */}
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
            <div className="mx-auto flex max-w-4xl flex-col space-y-3">
              {messages.map((msg) => {
                if (
                  parseAvatarSync(msg.text) !== null ||
                  parseCamState(msg.text) !== null
                ) {
                  return null;
                }
                if (msg.sender === "system") {
                  return (
                    <p
                      key={msg.id}
                      className="mx-auto max-w-md rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-center text-xs font-semibold text-slate-400"
                    >
                      {msg.text}
                    </p>
                  );
                }
                const imgSrc = parseChatImage(msg.text);
                return (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"
                      }`}
                  >
                    {imgSrc ? (
                      <button
                        type="button"
                        onClick={() => setLightboxSrc(imgSrc)}
                        aria-label="Open shared photo"
                        className={`group relative max-w-[75%] overflow-hidden rounded-2xl border p-1.5 transition-transform hover:scale-[1.01] sm:max-w-[320px] ${msg.sender === "me"
                            ? "rounded-br-sm border-[#FF3B7F]/50 bg-gradient-to-br from-[#FF3B7F]/25 to-[#9333EA]/25"
                            : "rounded-bl-sm border-white/15 bg-white/[0.08]"
                          }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imgSrc}
                          alt="Shared chat photo"
                          className="max-h-72 w-full rounded-xl object-cover"
                        />
                        <span className="mt-1 block px-1 text-right text-[10px] font-bold text-slate-300">
                          Tap to view
                        </span>
                      </button>
                    ) : (
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[60%] ${msg.sender === "me"
                            ? "rounded-br-sm bg-gradient-to-r from-[#FF3B7F] to-[#9333EA] font-medium text-white shadow-lg shadow-pink-500/15"
                            : "rounded-bl-sm border border-white/10 bg-white/[0.08] text-slate-100"
                          }`}
                      >
                        {msg.text}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Quick Icebreakers before user sends first message */}
              {matchStatus === "matched" && messages.length <= 1 && (
                <div className="flex flex-wrap justify-center gap-2 pt-4">
                  {QUICK_ICEBREAKERS.map((line) => (
                    <button
                      key={line}
                      type="button"
                      onClick={() => sendMessage(line)}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-slate-300 transition-colors hover:border-[#B8FF3B]/50 hover:text-[#B8FF3B]"
                    >
                      {line}
                    </button>
                  ))}
                </div>
              )}

              {peerTyping && (
                <p className="text-xs italic text-slate-400">
                  {peer?.name || "Partner"} is typing...
                </p>
              )}
              <div ref={chatEndRef} />
            </div>
          </div>

          {/* Full-Width Bottom Bar */}
          <div className="border-t border-white/10 bg-[#0D091A]/90 px-4 py-3.5 backdrop-blur-xl sm:px-8">
            <div className="mx-auto max-w-4xl">
              {imageError && (
                <div className="mb-2.5 flex items-center justify-between rounded-xl border border-rose-400/30 bg-rose-500/15 px-3.5 py-2 text-xs text-rose-200">
                  <span>{imageError}</span>
                  <button
                    type="button"
                    onClick={() => setImageError(null)}
                    aria-label="Dismiss image error"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {pendingImage && (
                <div className="mb-3 flex items-center justify-between gap-3 rounded-2xl border border-pink-400/30 bg-white/[0.05] p-2.5">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pendingImage.previewUrl}
                      alt="Selected photo preview"
                      className="h-14 w-14 rounded-xl border border-white/15 object-cover"
                    />
                    <div>
                      <p className="text-xs font-extrabold text-white">
                        Photo ready to send
                      </p>
                      <p className="text-[11px] text-[#B8FF3B]">
                        Compressed JPEG • Ephemeral
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPendingImage(null)}
                      aria-label="Cancel photo"
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-white/10"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSendPendingImage}
                      className="rounded-full bg-[#B8FF3B] px-4 py-1.5 text-xs font-black text-[#07050F] hover:scale-105"
                    >
                      Send Photo
                    </button>
                  </div>
                </div>
              )}

              {matchStatus === "peer_left" ? (
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => findMatch(profile)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B8FF3B] py-3.5 text-sm font-black text-[#07050F]"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>Find Next Match</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLeaveMatch}
                    className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10"
                  >
                    Back to Home
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSendChat}
                  className="flex items-center gap-2.5"
                >
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    disabled={isCompressingImage}
                    aria-label="Attach photo"
                    title="Attach photo"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-[#B8FF3B]/50 hover:text-[#B8FF3B] disabled:opacity-60"
                  >
                    {isCompressingImage ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ImagePlus className="h-5 w-5" />
                    )}
                  </button>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => {
                      setChatInput(e.target.value);
                      notifyTyping(e.target.value.length > 0);
                    }}
                    onPaste={handleChatPaste}
                    placeholder={`Message ${peer?.name || "partner"} (or paste/attach photo)...`}
                    aria-label="Chat message"
                    className="flex-1 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#FF4D8D] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#FF3B7F] to-[#9333EA] text-white shadow-lg shadow-pink-500/25 transition-transform hover:scale-105"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      ) : matchStatus === "searching" ? (
        /* 3. FULL-PAGE RADAR SEARCHING ANIMATION (Full viewport without navbar) */
        <div className="bg-cyber-grid fixed inset-0 z-[60] flex h-dvh w-screen flex-col items-center justify-center overflow-x-hidden overflow-y-auto bg-[#07050F] px-4 py-6 text-center">
          <Particles
            className="absolute inset-0 z-0"
            quantity={40}
            ease={80}
            size={0.7}
            color="#B8FF3B"
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Radar Stage */}
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
              {/* Pulsing Ripple Rings */}
              <span className="animate-radar-ripple absolute inset-0 rounded-full border-2 border-[#B8FF3B]/55" />
              <span
                className="animate-radar-ripple absolute inset-0 rounded-full border-2 border-[#FF3B7F]/45"
                style={{ animationDelay: "0.8s" }}
              />
              <span
                className="animate-radar-ripple absolute inset-0 rounded-full border border-purple-400/40"
                style={{ animationDelay: "1.6s" }}
              />

              {/* Concentric Static Radar Grid Rings */}
              <span className="absolute inset-3 rounded-full border border-white/10" />
              <span className="absolute inset-12 rounded-full border border-white/10" />
              <span className="absolute inset-20 rounded-full border border-white/15" />

              {/* Crosshair Lines */}
              <span className="pointer-events-none absolute inset-x-3 h-px bg-white/10" />
              <span className="pointer-events-none absolute inset-y-3 w-px bg-white/10" />

              {/* Rotating Radar Sweep Beam */}
              <div
                className="animate-radar-sweep pointer-events-none absolute inset-3 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(184, 255, 59, 0.36) 0deg, rgba(255, 59, 127, 0.14) 48deg, transparent 85deg, transparent 360deg)",
                }}
              />

              {/* Signal Blip Dots */}
              <span className="animate-ping absolute right-14 top-16 h-2.5 w-2.5 rounded-full bg-[#B8FF3B]" />
              <span
                className="animate-ping absolute bottom-16 left-14 h-2.5 w-2.5 rounded-full bg-[#FF3B7F]"
                style={{ animationDelay: "0.6s" }}
              />

              {/* User Center Avatar */}
              <div className="relative z-10 h-24 w-24 overflow-hidden rounded-full border-[3px] border-[#B8FF3B] bg-[#0D091A] shadow-2xl shadow-[#B8FF3B]/35">
                <Image
                  src={activeAvatar.src}
                  alt={activeAvatar.label}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
            </div>

            <h1 className="mt-8 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Scanning for a Match...
            </h1>
            <p className="mt-2 max-w-md text-sm text-slate-300">
              {statusMessage ||
                "Finding someone matching your gender preference and languages."}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-bold">
              <span className="rounded-full border border-[#B8FF3B]/35 bg-[#B8FF3B]/10 px-3.5 py-1 text-[#B8FF3B] capitalize">
                Looking for:{" "}
                {profile.targetGender === "any" ? "Anyone" : profile.targetGender}
              </span>
              <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-purple-200">
                {profile.languages.slice(0, 3).join(", ")}
              </span>
            </div>

            {limitNotice && (
              <div className="mt-5 max-w-md rounded-2xl border border-amber-400/35 bg-amber-500/15 px-5 py-3 text-xs font-semibold text-amber-100">
                {limitNotice.message}
              </div>
            )}

            <button
              type="button"
              onClick={leaveMatch}
              className="mt-8 rounded-full border border-white/20 bg-white/10 px-7 py-3 text-sm font-extrabold text-white transition-colors hover:border-rose-400/50 hover:bg-rose-500/20"
            >
              Cancel Search
            </button>
          </div>
        </div>
      ) : view === "edit" ? (
        /* 4. FULL-PAGE EDIT YOUR PROFILE VIEW */
        <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-8 sm:py-10">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setView("home")}
                aria-label="Back to Home"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="text-xl font-black text-white sm:text-2xl">
                Edit Your Profile
              </h1>
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-emerald-300">
              100% FREE
            </span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Left Column: Avatar Preview & Picker */}
            <div className="glass-card rounded-3xl p-6 lg:col-span-5">
              <div className="flex flex-col items-center">
                <div className="relative h-28 w-28 overflow-hidden rounded-full border-[3px] border-[#FF4D8D] bg-white/10 shadow-xl shadow-pink-500/25">
                  <Image
                    src={draftAvatar.src}
                    alt={draftAvatar.label}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-xs font-bold text-slate-400">
                  {draftAvatar.label}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-white">
                    Choose Free Avatar
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300">
                    100% FREE
                  </span>
                </div>

                <p className="mt-4 text-xs font-bold text-slate-300">👦 Boys</p>
                <div className="mt-2.5 grid grid-cols-4 gap-2 sm:gap-3">
                  {boyAvatars.map((avatar) => {
                    const selected = draft.avatarId === avatar.id;
                    return (
                      <button
                        key={avatar.id}
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, avatarId: avatar.id }))
                        }
                        aria-label={`Select ${avatar.label}`}
                        className={`relative mx-auto aspect-square w-full max-w-16 overflow-hidden rounded-full border-2 transition-all ${selected
                            ? "scale-105 border-[#B8FF3B] shadow-lg shadow-[#B8FF3B]/30 ring-2 ring-[#B8FF3B]/40"
                            : "border-white/15 opacity-80 hover:scale-105 hover:opacity-100"
                          }`}
                      >
                        <Image
                          src={avatar.src}
                          alt={avatar.label}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>

                <p className="mt-5 text-xs font-bold text-slate-300">👧 Girls</p>
                <div className="mt-2.5 grid grid-cols-4 gap-2 sm:gap-3">
                  {girlAvatars.map((avatar) => {
                    const selected = draft.avatarId === avatar.id;
                    return (
                      <button
                        key={avatar.id}
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, avatarId: avatar.id }))
                        }
                        aria-label={`Select ${avatar.label}`}
                        className={`relative mx-auto aspect-square w-full max-w-16 overflow-hidden rounded-full border-2 transition-all ${selected
                            ? "scale-105 border-[#FF4D8D] shadow-lg shadow-pink-500/30 ring-2 ring-pink-400/40"
                            : "border-white/15 opacity-80 hover:scale-105 hover:opacity-100"
                          }`}
                      >
                        <Image
                          src={avatar.src}
                          alt={avatar.label}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Info, Gender, Languages, Interests */}
            <div className="glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-7">
              <div className="space-y-6">
                <div>
                  <span className="block text-sm font-extrabold text-white">
                    Your Information
                  </span>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      maxLength={28}
                      value={draft.name}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Anonymous"
                      aria-label="Display Name"
                      className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-[#FF4D8D] focus:outline-none"
                    />
                    <input
                      type="text"
                      maxLength={80}
                      value={draft.bio}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, bio: e.target.value }))
                      }
                      placeholder="Find Friend and Chill"
                      aria-label="Profile Bio"
                      className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-[#FF4D8D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-gender-select"
                    className="block text-sm font-extrabold text-white"
                  >
                    Select your gender
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="profile-gender-select"
                      value={draft.gender}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          gender: e.target.value as UserGender,
                        }))
                      }
                      className="w-full appearance-none rounded-2xl border border-white/15 bg-[#161029] px-4 py-3.5 text-sm font-bold text-white focus:border-[#FF4D8D] focus:outline-none"
                    >
                      {USER_GENDER_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-extrabold text-white">
                    Languages you speak
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {OFFICIAL_LANGUAGES.map((lang) => {
                      const active = draft.languages.includes(lang);
                      return (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => toggleDraftLanguage(lang)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all ${active
                              ? "border-purple-400 bg-gradient-to-r from-[#9333EA] to-[#7C3AED] text-white shadow-sm shadow-purple-500/30"
                              : "border-white/15 bg-white/5 text-slate-300 hover:border-white/30"
                            }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                          <span>{lang}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs italic text-slate-400">
                    Tip: The more languages you select, the faster you&apos;ll
                    find a match!
                  </p>
                </div>

                <div>
                  <span className="block text-sm font-extrabold text-white">
                    Interests (up to 3)
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {OFFICIAL_INTERESTS.map((interest) => {
                      const active = draft.interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggleDraftInterest(interest)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all ${active
                              ? "border-purple-400 bg-gradient-to-r from-[#9333EA] to-[#FF3B7F] text-white shadow-sm"
                              : "border-white/15 bg-white/5 text-slate-300 hover:border-white/30"
                            }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                          <span>{interest}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveProfile}
                className="mt-8 w-full rounded-full bg-gradient-to-r from-[#FF3B7F] via-[#9333EA] to-[#4F46E5] py-4 text-sm font-black text-white shadow-xl shadow-pink-500/25 transition-transform hover:scale-[1.01]"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* 5. FULL-PAGE HOME / CONNECT SCREEN */
        <div className="bg-cyber-grid relative flex min-h-0 w-full flex-1 flex-col justify-between overflow-hidden px-4 py-5 sm:px-8 sm:py-6">
          <Particles
            className="absolute inset-0 z-0"
            quantity={35}
            ease={80}
            size={0.65}
            color="#FF4D8D"
          />

          {/* Top App Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-md">
              <span
                className={`h-2.5 w-2.5 rounded-full ${connectionState === "connected"
                    ? "bg-emerald-400 shadow-sm shadow-emerald-400"
                    : connectionState === "connecting"
                      ? "animate-pulse bg-amber-400"
                      : "bg-rose-500"
                  }`}
              />
              <span className="text-sm font-black text-white sm:text-base">
                {onlineCount} Online
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {/* <button
                type="button"
                onClick={() => {
                  setServerInput(socketUrl);
                  setShowServerConfig((prev) => !prev);
                }}
                aria-label="Socket server settings"
                title="Socket Server Settings"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <Server className="h-4 w-4" />
              </button> */}

              <button
                type="button"
                onClick={openEditProfile}
                aria-label="Edit Your Profile"
                className="group flex items-center gap-2.5 rounded-full border border-purple-400/40 bg-white/5 p-1 pr-4 backdrop-blur-md transition-all hover:border-[#B8FF3B]"
              >
                <span className="relative h-9 w-9 overflow-hidden rounded-full border border-white/20">
                  <Image
                    src={activeAvatar.src}
                    alt={activeAvatar.label}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </span>
                <span className="text-xs font-extrabold text-white group-hover:text-[#B8FF3B]">
                  Edit Profile
                </span>
              </button>
            </div>
          </div>

          {/* Optional Server URL Drawer */}
          {showServerConfig && (
            <div className="relative z-20 mx-auto mt-4 w-full max-w-md rounded-2xl border border-white/15 bg-[#0D091A] p-4 text-xs shadow-2xl">
              <p className="font-extrabold text-white">Socket.IO Server URL</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Defaults to{" "}
                <code className="text-pink-300">{DEFAULT_SOCKET_URL}</code>
              </p>
              <div className="mt-2.5 flex gap-2">
                <input
                  type="url"
                  value={serverInput}
                  onChange={(e) => setServerInput(e.target.value)}
                  placeholder="http://localhost:4000"
                  className="flex-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white focus:border-[#B8FF3B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveServerUrl}
                  className="rounded-xl bg-[#B8FF3B] px-3.5 py-2 font-black text-[#07050F]"
                >
                  Save
                </button>
              </div>
            </div>
          )}

          {/* Main Centered Connect Stage */}
          <div className="relative z-10 mx-auto my-auto flex w-full max-w-2xl flex-col items-center py-8 text-center">
            <svg
              viewBox="0 0 260 140"
              className="h-36 w-64"
              aria-hidden="true"
            >
              <line
                x1="28"
                y1="126"
                x2="232"
                y2="126"
                stroke="#334155"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect x="176" y="88" width="24" height="36" rx="4" fill="#7C3AED" />
              <rect x="178" y="34" width="10" height="54" rx="5" fill="#10B981" />
              <rect x="190" y="42" width="10" height="46" rx="5" fill="#059669" />
              <rect x="168" y="50" width="9" height="38" rx="4.5" fill="#10B981" />
              <rect x="44" y="64" width="128" height="60" rx="8" fill="#1E293B" />
              <rect x="38" y="76" width="16" height="48" rx="6" fill="#0F172A" />
              <path
                d="M66 118 L92 86 L124 94"
                stroke="#7C3AED"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M84 82 L114 70 L122 86 L92 94 Z" fill="#FDE047" />
              <path d="M124 62 L152 72 L144 98 L120 92 Z" fill="#EAB308" />
              <circle cx="138" cy="48" r="11" fill="#F97316" />
              <rect
                x="76"
                y="60"
                width="12"
                height="20"
                rx="2.5"
                fill="#FFFFFF"
                stroke="#FF3B7F"
                strokeWidth="2.5"
              />
            </svg>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Welcome back, {profile.name}
            </h1>
            <p className="mt-2 max-w-md text-sm text-slate-400 sm:text-base">
              Ready to meet someone new? Just tap Connect below and start
              chatting or calling instantly.
            </p>

            {/* Connection Status Pill */}
            <div className="mt-4">
              {connectionState === "connected" ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Connected • Online</span>
                </span>
              ) : connectionState === "connecting" ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-200">
                  <span>Connecting to server...</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setServerInput(socketUrl);
                    setShowServerConfig(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-400/35 bg-rose-500/10 px-4 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/20"
                >
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span>Server Offline • Tap to configure URL</span>
                </button>
              )}
            </div>

            {/* Gender & Match Target Card */}
            <div className="glass-card mt-7 w-full max-w-lg rounded-3xl p-5 text-left">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300">
                  You:{" "}
                  <strong className="capitalize text-white">
                    {profile.gender}
                  </strong>{" "}
                  • {profile.languages.slice(0, 3).join(", ")}
                </span>
                <button
                  type="button"
                  onClick={openEditProfile}
                  className="font-extrabold text-[#FF4D8D] hover:underline"
                >
                  Edit Profile
                </button>
              </div>

              <p className="mt-3.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Match Me With
              </p>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {TARGET_GENDER_OPTIONS.map((opt) => {
                  const active = profile.targetGender === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleTargetGenderChange(opt.id)}
                      className={`rounded-full border py-2 text-xs font-extrabold transition-all ${active
                          ? "border-[#B8FF3B] bg-[#B8FF3B] text-[#07050F]"
                          : "border-white/15 bg-white/5 text-slate-300 hover:border-white/30"
                        }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {statusMessage && (
              <p className="mt-4 text-xs font-semibold text-pink-200">
                {statusMessage}
              </p>
            )}

            <div className="mt-6 w-full max-w-lg">
              <ShimmerButton
                type="button"
                onClick={() => findMatch(profile)}
                background="linear-gradient(135deg, #FF3B7F 0%, #9333EA 100%)"
                shimmerColor="#B8FF3B"
                className="w-full py-4 text-base font-black shadow-xl shadow-pink-500/30 hover:scale-[1.02]"
              >
                <span>Connect</span>
              </ShimmerButton>
            </div>
          </div>

          {/* Minimal Legal Links */}
          <div className="relative z-10 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Link href="/terms" className="hover:text-slate-300">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
