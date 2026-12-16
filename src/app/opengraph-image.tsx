import { ImageResponse } from "next/og";
import { APP_RELEASE } from "@/lib/site";

export const alt =
  "VibeMatch — No Coins. Free HD Voice & Video Calls (Direct Official APK)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 14% 20%, rgba(255, 59, 127, 0.28), transparent 45%), radial-gradient(circle at 86% 18%, rgba(139, 92, 246, 0.3), transparent 45%), linear-gradient(135deg, #07050F 0%, #110B24 55%, #07050F 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "18px",
                background: "linear-gradient(135deg, #FF3B7F 0%, #9333EA 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "34px",
                fontWeight: 900,
              }}
            >
              V
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "36px",
                fontWeight: 900,
                letterSpacing: "0.04em",
                color: "#FFFFFF",
              }}
            >
              <span>VIBE</span>
              <span style={{ color: "#FF4D8D" }}>MATCH</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(184, 255, 59, 0.14)",
              border: "2px solid rgba(184, 255, 59, 0.6)",
              color: "#B8FF3B",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            HD • 0 COINS • 100% FREE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "66px",
              fontWeight: 900,
              lineHeight: 1.05,
              color: "#FFFFFF",
            }}
          >
            <span>No Coins. Just Real Vibes.</span>
            <span style={{ color: "#FF4D8D" }}>Free HD Voice &amp; Video.</span>
          </div>
          <div
            style={{
              fontSize: "27px",
              color: "#CBD5E1",
              maxWidth: "940px",
              lineHeight: 1.38,
            }}
          >
            Pick a free anime avatar, match by gender &amp; 7 Indian languages,
            and call free without Play Store paywalls. Direct Official APK.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "16px", fontSize: "22px", fontWeight: 800 }}>
            <span
              style={{
                padding: "12px 24px",
                borderRadius: "999px",
                background: "#B8FF3B",
                color: "#07050F",
              }}
            >
              Download Official APK (Free)
            </span>
            <span
              style={{
                padding: "12px 24px",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#FFFFFF",
              }}
            >
              Compare vs Other Apps
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#94A3B8",
              fontWeight: 700,
            }}
          >
            {`${APP_RELEASE.minAndroid} • ${APP_RELEASE.fileSize}`}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
