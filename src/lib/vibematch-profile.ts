import { SUPPORTED_LANGUAGES } from "@/lib/site";

export type UserGender = "male" | "female" | "other";
export type TargetGender = "any" | "male" | "female" | "other";

export interface AvatarOption {
  id: number;
  src: string;
  label: string;
  group: "boys" | "girls";
}

export const OFFICIAL_AVATARS: AvatarOption[] = [
  { id: 0, src: "/avatars/avatar_0.png", label: "Glasses Boy", group: "boys" },
  { id: 1, src: "/avatars/avatar_1.png", label: "Denim Boy", group: "boys" },
  { id: 2, src: "/avatars/avatar_2.png", label: "Beanie Boy", group: "boys" },
  { id: 3, src: "/avatars/avatar_3.png", label: "Hoodie Boy", group: "boys" },
  { id: 4, src: "/avatars/avatar_4.png", label: "Pink Hoodie Girl", group: "girls" },
  { id: 5, src: "/avatars/avatar_5.png", label: "Ponytail Girl", group: "girls" },
  { id: 6, src: "/avatars/avatar_6.png", label: "Mint Sweater Girl", group: "girls" },
  { id: 7, src: "/avatars/avatar_7.png", label: "Curly Hair Girl", group: "girls" },
];

export const OFFICIAL_INTERESTS = [
  "🏈 Sports",
  "🍕 Food",
  "👠 Fashion",
  "🌴 Travel",
  "🎨 Art",
  "🎮 Gaming",
] as const;

export const OFFICIAL_LANGUAGES = [...SUPPORTED_LANGUAGES];

export interface VibeProfile {
  userId: string;
  avatarId: number;
  name: string;
  bio: string;
  gender: UserGender;
  targetGender: TargetGender;
  languages: string[];
  interests: string[];
}

const PROFILE_STORAGE_KEY = "vibematch_web_profile_v1";
const SOCKET_URL_STORAGE_KEY = "vibematch_socket_url_v1";

export const DEFAULT_SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL?.replace(/\/+$/, "") ||
  "http://localhost:4000";

function createUserId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `web_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `web_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export const STATIC_DEFAULT_PROFILE: VibeProfile = {
  userId: "",
  avatarId: 0,
  name: "Anonymous",
  bio: "Find Friend and Chill",
  gender: "male",
  targetGender: "any",
  languages: ["English", "Hindi"],
  interests: ["🏈 Sports", "🍕 Food", "👠 Fashion"],
};

export function getDefaultProfile(): VibeProfile {
  return {
    ...STATIC_DEFAULT_PROFILE,
    userId: createUserId(),
  };
}

export function loadStoredProfile(): VibeProfile {
  if (typeof window === "undefined") {
    return getDefaultProfile();
  }
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) {
      const fresh = getDefaultProfile();
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw) as Partial<VibeProfile>;
    const fallback = getDefaultProfile();
    return {
      userId: parsed.userId || fallback.userId,
      avatarId:
        typeof parsed.avatarId === "number" &&
          parsed.avatarId >= 0 &&
          parsed.avatarId < OFFICIAL_AVATARS.length
          ? parsed.avatarId
          : fallback.avatarId,
      name: parsed.name?.trim() ? parsed.name : fallback.name,
      bio: parsed.bio?.trim() ? parsed.bio : fallback.bio,
      gender:
        parsed.gender === "male" ||
          parsed.gender === "female" ||
          parsed.gender === "other"
          ? parsed.gender
          : fallback.gender,
      targetGender:
        parsed.targetGender === "any" ||
          parsed.targetGender === "male" ||
          parsed.targetGender === "female" ||
          parsed.targetGender === "other"
          ? parsed.targetGender
          : fallback.targetGender,
      languages:
        Array.isArray(parsed.languages) && parsed.languages.length > 0
          ? parsed.languages
          : fallback.languages,
      interests: Array.isArray(parsed.interests)
        ? parsed.interests.slice(0, 3)
        : fallback.interests,
    };
  } catch {
    return getDefaultProfile();
  }
}

let cachedClientProfile: VibeProfile | null = null;
const profileListeners = new Set<() => void>();

export function subscribeProfile(listener: () => void): () => void {
  profileListeners.add(listener);
  return () => {
    profileListeners.delete(listener);
  };
}

export function getClientProfileSnapshot(): VibeProfile {
  if (!cachedClientProfile) {
    cachedClientProfile = loadStoredProfile();
  }
  return cachedClientProfile;
}

export function getServerProfileSnapshot(): VibeProfile {
  return STATIC_DEFAULT_PROFILE;
}

export function saveStoredProfile(profile: VibeProfile): void {
  cachedClientProfile = profile;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }
  for (const listener of profileListeners) {
    listener();
  }
}

let cachedClientSocketUrl: string | null = null;
const socketUrlListeners = new Set<() => void>();

export function subscribeSocketUrl(listener: () => void): () => void {
  socketUrlListeners.add(listener);
  return () => {
    socketUrlListeners.delete(listener);
  };
}

export function getClientSocketUrlSnapshot(): string {
  if (!cachedClientSocketUrl) {
    cachedClientSocketUrl = loadStoredSocketUrl();
  }
  return cachedClientSocketUrl;
}

export function getServerSocketUrlSnapshot(): string {
  return DEFAULT_SOCKET_URL;
}

export function loadStoredSocketUrl(): string {
  if (typeof window === "undefined") return DEFAULT_SOCKET_URL;
  try {
    return (
      window.localStorage.getItem(SOCKET_URL_STORAGE_KEY) || DEFAULT_SOCKET_URL
    );
  } catch {
    return DEFAULT_SOCKET_URL;
  }
}

export function saveStoredSocketUrl(url: string): void {
  const cleaned = url.trim().replace(/\/+$/, "");
  cachedClientSocketUrl = cleaned || DEFAULT_SOCKET_URL;
  if (typeof window !== "undefined") {
    try {
      if (cleaned) {
        window.localStorage.setItem(SOCKET_URL_STORAGE_KEY, cleaned);
      } else {
        window.localStorage.removeItem(SOCKET_URL_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }
  for (const listener of socketUrlListeners) {
    listener();
  }
}
