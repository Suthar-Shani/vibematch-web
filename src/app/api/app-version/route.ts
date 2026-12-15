import { NextResponse } from "next/server";
import { APP_RELEASE, SITE_URL } from "@/lib/site";

export async function GET() {
  return NextResponse.json({
    platform: "android",
    latestVersion: process.env.APP_LATEST_VERSION || APP_RELEASE.version,
    latestBuildNumber: Number(process.env.APP_LATEST_BUILD || 3),
    minSupportedBuildNumber: Number(process.env.APP_MIN_SUPPORTED_BUILD || 1),
    forceUpdate: process.env.APP_FORCE_UPDATE === "true",
    title: "New Update Available",
    releaseNotes: process.env.APP_RELEASE_NOTES || "Change url and some fixes.",
    downloadUrl:
      process.env.APP_DOWNLOAD_URL || `${SITE_URL}${APP_RELEASE.downloadApiPath}`,
  });
}
