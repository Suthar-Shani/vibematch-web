import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { FooterGate } from "@/components/FooterGate";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, APP_RELEASE } from "@/lib/site";
import { cn } from "@/lib/utils";

export const viewport: Viewport = {
  themeColor: "#07050f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "VibeMatch — No Coins. Free HD Voice & Video Calls | Direct Official APK",
    template: "%s | VibeMatch",
  },
  description:
    "Download VibeMatch APK directly from the official website (not on Play Store). Enjoy 100% free HD voice & video calls, free avatars, gender matching, and 7 Indian languages without coin paywalls.",
  keywords: [
    "VibeMatch",
    "VibeMatch APK download",
    "VibeMatch official website",
    "free video call app",
    "free voice call stranger chat",
    "free calling app without coins",
    "anonymous chat and call app",
    "direct APK download Android",
    "free Hindi Tamil Telugu video chat app",
  ],
  authors: [{ name: "VibeMatch Team" }],
  creator: "VibeMatch",
  publisher: "VibeMatch",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "VibeMatch",
    title: "VibeMatch — No Coins. Free HD Voice & Video Calls (Direct APK)",
    description:
      "Meet new friends anonymously with free HD voice & video calls, free avatars, and language matching. Direct official Android APK download.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VibeMatch — 100% Free HD Calls & Anonymous Chat (Official APK)",
    description:
      "Zero coins. Free HD voice & video calls, 7 Indian languages, and free illustrated avatars. Compare VibeMatch vs other calling apps and download the APK directly.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Social Networking",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "VibeMatch",
  url: SITE_URL,
  description:
    "Official website for VibeMatch Android app — 100% free HD voice & video calling, anonymous chat, and direct APK download.",
};

const softwareAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "VibeMatch",
  operatingSystem: "Android 7.0+",
  applicationCategory: "SocialNetworkingApplication",
  softwareVersion: APP_RELEASE.version,
  fileSize: APP_RELEASE.fileSize,
  downloadUrl: `${SITE_URL}${APP_RELEASE.downloadApiPath}`,
  url: SITE_URL,
  description:
    "VibeMatch is a 100% free voice and video calling app with anonymous matching, free illustrated avatars, gender-matched partner search, and Indian regional language filters.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "100% Free HD Voice & Video Calls",
    "Anonymous Matching without Play Store limits",
    "Free Illustrated Boy & Girl Avatars",
    "Gender-Matched Partner Search",
    "English, Hindi, Tamil, Telugu, Malayalam, Kannada & Marathi support",
    "My Friends List & Live Call Reactions",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("dark h-full antialiased")}>
      <body className="flex min-h-full flex-col bg-[#07050F] text-slate-100 selection:bg-[#FF3B7F] selection:text-white">
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-59SL99HZ"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={softwareAppJsonLd} />
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <FooterGate />
      </body>
    </html>
  );
}
