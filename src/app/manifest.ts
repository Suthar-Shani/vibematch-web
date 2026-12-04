import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VibeMatch — Free HD Voice & Video Call App",
    short_name: "VibeMatch",
    description:
      "Meet new friends anonymously with 100% free HD voice & video calls, free avatars, and regional language matching. Direct Android APK download.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ff4479",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
