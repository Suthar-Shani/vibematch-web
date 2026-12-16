import type { Metadata } from "next";
import { WebMatchApp } from "@/components/WebMatchApp";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Live Web Match — Free Anonymous Chat & HD Calls",
  description:
    "Edit your free VibeMatch avatar profile, pick your gender & languages, and connect instantly with Socket.IO live matching and free HD voice & video calls.",
  alternates: {
    canonical: "/app",
  },
  openGraph: {
    title: "VibeMatch Live Web Match — Instant Gender-Matched Chat & Calls",
    description:
      "Connect anonymously right from your browser with free avatars, gender matching, ephemeral chat, and WebRTC HD voice & video calls.",
    url: `${SITE_URL}/app`,
  },
};

export default function AppMatchPage() {
  return <WebMatchApp />;
}
