export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://vibematch.app";

export const CONTACT_WEBSITE =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://vibematch.bond";

export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@vibematch.bond";

export const APP_RELEASE = {
  name: "VibeMatch",
  version: "1.0.0",
  packageName: "com.vibematch.app",
  fileName: "vibematch.apk",
  downloadApiPath: "/api/download",
  directFilePath: "/downloads/vibematch.apk",
  minAndroid: "Android 7.0+",
  architecture: "Universal (arm64-v8a / armeabi-v7a)",
  fileSize: "93.4 MB",
  updatedAt: "2026-12-04",
  playStoreStatus: "Direct Website APK Only (Not on Google Play Store)",
};

export const SUPPORTED_LANGUAGES = [
  "English",
  "Hindi",
  "Tamil",
  "Telugu",
  "Malayalam",
  "Kannada",
  "Marathi",
] as const;

export interface ComparisonRow {
  feature: string;
  vibematch: string;
  otherApps: string;
  vibematchHighlight?: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Voice & Video Calling Cost",
    vibematch: "100% Free HD Voice & Video Calls — no coins or minute caps",
    otherApps: "Basic chat free, coins / VIP / Turbo passes pushed for calls",
    vibematchHighlight: true,
  },
  {
    feature: "Gender-Matched Partner Search",
    vibematch: "Built-in gender-matched discovery included free",
    otherApps: "Gender filters typically locked behind paid VIP tiers",
    vibematchHighlight: true,
  },
  {
    feature: "Regional Indian Language Filters",
    vibematch: "Match by English, Hindi, Tamil, Telugu, Malayalam, Kannada & Marathi",
    otherApps: "General random queue without regional language pills",
    vibematchHighlight: true,
  },
  {
    feature: "Privacy & Free Illustrated Avatars",
    vibematch: "100% free anime/cartoon Boy & Girl avatars + Anonymous mode",
    otherApps: "Primarily cam-to-cam video focused with immediate camera exposure",
    vibematchHighlight: true,
  },
  {
    feature: "In-Call Experience & Switchability",
    vibematch: "Text chat first, then tap HD Voice or Video + live Emoji/Rose reactions",
    otherApps: "Drops straight into random live cam feeds",
  },
  {
    feature: "Distribution & Download",
    vibematch: "Direct verified APK from official VibeMatch website (no Play Store limits)",
    otherApps: "Heavy app-store fees passed onto users via in-app purchases",
  },
  {
    feature: "Friends List & Reconnect",
    vibematch: "Save matches to My Friends and call again anytime for free",
    otherApps: "Focuses on one-time swipe-next stranger sessions",
  },
];

export interface AppScreenshot {
  src: string;
  alt: string;
  title: string;
  caption: string;
  badge: string;
}

export const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    src: "/screenshots/call-screen.png",
    alt: "VibeMatch live free HD voice and video call screen with interest tags and live reactions",
    title: "HD • FREE Live Calls",
    caption:
      "Crystal-clear voice & video calls with zero coin paywalls, shared language/interest tags, and live emoji reactions.",
    badge: "HD • FREE",
  },
  {
    src: "/screenshots/home-screen.png",
    alt: "VibeMatch home dashboard showing live online status, anonymous welcome, and My Friends button",
    title: "Instant Anonymous Start",
    caption:
      "See live online status and jump straight into a new conversation or call saved contacts from My Friends.",
    badge: "Connected • Online",
  },
  {
    src: "/screenshots/profile-edit.png",
    alt: "VibeMatch profile customization with 100% free illustrated avatars, gender selector, and 7 Indian language pills",
    title: "100% Free Avatars & Languages",
    caption:
      "Pick a free illustrated Boy or Girl avatar, stay anonymous, and choose up to 7 languages you speak.",
    badge: "100% FREE",
  },
  {
    src: "/screenshots/matching.png",
    alt: "VibeMatch gender-matched partner search screen",
    title: "Smart Matchmaking",
    caption:
      "Fast real-time matching that respects your language preferences and gender-matched partner filter.",
    badge: "Fast Match",
  },
  {
    src: "/screenshots/chat-screen.png",
    alt: "VibeMatch matched chat screen with instant voice call and video call buttons",
    title: "Chat First, Call Anytime",
    caption:
      "Break the ice over text first, then tap the Voice or Video Call icon whenever you feel comfortable.",
    badge: "Voice + Video",
  },
  {
    src: "/screenshots/splash.png",
    alt: "VibeMatch app splash screen featuring the pink heart chat mascot",
    title: "Fast & Clean Experience",
    caption:
      "Official Android APK v1.0.0 optimized to launch quickly and run smoothly on 4G and Wi-Fi networks.",
    badge: "v1.0.0 APK",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Why is VibeMatch not on Google Play Store?",
    answer:
      "VibeMatch is distributed directly from our official website so we can offer 100% free HD voice and video calls, free gender-matched discovery, and unrestricted updates without Play Store billing fees or coin paywalls.",
  },
  {
    question: "Are voice and video calls really 100% free on VibeMatch?",
    answer:
      "Yes. Unlike apps that charge coins per minute or lock gender and language filters behind VIP passes, VibeMatch gives every user unlimited free HD voice calls, video calls, text chat, and illustrated avatars.",
  },
  {
    question: "How is VibeMatch better than other calling apps?",
    answer:
      "VibeMatch gives you free HD voice and video calling without coin pressure, privacy-friendly free avatars so you don't have to show your face immediately, gender-matched searching, and 7 regional language filters (English, Hindi, Tamil, Telugu, Malayalam, Kannada, Marathi).",
  },
  {
    question: "How do I install the VibeMatch APK safely on Android?",
    answer:
      `Tap 'Download Official APK' on this website to save ${APP_RELEASE.fileName}. Open the downloaded file from your browser or Downloads folder, tap 'Settings' when prompted to allow 'Install unknown apps' for your browser, and confirm Install.`,
  },
  {
    question: "Do I need to upload real photos or share my phone number?",
    answer:
      "No. You can join as an Anonymous user, choose a 100% free Boy or Girl illustrated avatar, set your preferred languages, and start matching right away.",
  },
  {
    question: "Can I add people I vibe with as friends?",
    answer:
      "Yes! Use the 'My Friends' list inside VibeMatch to keep in touch with matches you enjoyed talking to and call or message them again for free.",
  },
];
