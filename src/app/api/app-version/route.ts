import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    platform: "android",
    latestVersion: process.env.APP_LATEST_VERSION || "1.0.2",
    latestBuildNumber: Number(process.env.APP_LATEST_BUILD || 3),
    minSupportedBuildNumber: Number(process.env.APP_MIN_SUPPORTED_BUILD || 1),
    forceUpdate: true,
    title: "New Update Available",
    releaseNotes: process.env.APP_RELEASE_NOTES || "Change url and some fixes.",
    downloadUrl: process.env.APP_DOWNLOAD_URL || "https://vibematch.bond/app-release.apk",
  });
}
