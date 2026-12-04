# VibeMatch Official Website (`vibematch-web`)

Official Next.js 16 website for **VibeMatch** — featuring direct official Android APK download (not hosted on Google Play Store), 100% free HD voice & video calls showcase, interactive app screen previews, **VibeMatch vs Other Calling Apps** comparison, and full technical SEO.

## Adding Your Compiled Android APK

Place your signed release APK at:

```text
public/downloads/VibeMatch-v1.0.0.apk
```

When present, `/api/download` streams the binary directly with `application/vnd.android.package-archive` headers. You can also update version, file name, size, and Android requirements in `src/lib/site.ts`.

## SEO Configuration

1. Copy `.env.example` to `.env.local` (or set in your hosting dashboard):
   ```env
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```
2. Built-in SEO routes & metadata:
   - `/sitemap.xml` (`src/app/sitemap.ts`)
   - `/robots.txt` (`src/app/robots.ts`)
   - `/manifest.webmanifest` (`src/app/manifest.ts`)
   - `/opengraph-image` (`src/app/opengraph-image.tsx`)
   - JSON-LD `WebSite`, `SoftwareApplication`, `FAQPage`, and `BreadcrumbList` schemas.

## Development & Build

```bash
npm run dev
npm run build
npm start
```
