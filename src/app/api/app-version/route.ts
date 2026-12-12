import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    platform: "android",
    latestVersion: process.env.APP_LATEST_VERSION || "1.0.1",
    latestBuildNumber: Number(process.env.APP_LATEST_BUILD || 2),
    minSupportedBuildNumber: Number(process.env.APP_MIN_SUPPORTED_BUILD || 1),
    forceUpdate: process.env.APP_FORCE_UPDATE === "true",
    title: "New Update Available",
    releaseNotes:
      process.env.APP_RELEASE_NOTES ||
      "Bug fixes, Android 15 camera improvements, and better stability.",
    downloadUrl:
      process.env.APP_DOWNLOAD_URL || "https://vibematch.bond/app-release.apk",
  });
}
