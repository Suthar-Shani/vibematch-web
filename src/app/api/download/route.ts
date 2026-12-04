import { createReadStream, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { APP_RELEASE } from "@/lib/site";

export async function GET(request: Request) {
  const apkPath = join(
    process.cwd(),
    "public",
    "downloads",
    APP_RELEASE.fileName
  );

  if (!existsSync(apkPath)) {
    const fallbackUrl = new URL("/download?apk=pending", request.url);
    return NextResponse.redirect(fallbackUrl, { status: 302 });
  }

  const stats = statSync(apkPath);
  const nodeStream = createReadStream(apkPath);
  const webStream = Readable.toWeb(nodeStream) as ReadableStream;

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": `attachment; filename="${APP_RELEASE.fileName}"`,
      "Content-Length": stats.size.toString(),
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
