import { ImageResponse } from "next/og";
import { APP_RELEASE } from "@/lib/site";

export const alt =
  "VibeMatch — 100% Free HD Voice & Video Call App (Direct Official APK)";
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
            "linear-gradient(135deg, #FFF5F8 0%, #FFFFFF 52%, #F5EEFF 100%)",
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
                background: "linear-gradient(135deg, #FF6B98 0%, #E11D62 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "34px",
                fontWeight: 800,
              }}
            >
              V
            </div>
            <div
              style={{
                fontSize: "36px",
                fontWeight: 900,
                letterSpacing: "0.04em",
                color: "#B81D5B",
              }}
            >
              VIBEMATCH
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "#ECFDF5",
              border: "2px solid #10B981",
              color: "#047857",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            HD • 100% FREE CALLS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "62px",
              fontWeight: 900,
              lineHeight: 1.08,
              color: "#181024",
            }}
          >
            <span>Free Voice &amp; Video Calls.</span>
            <span>Zero Coins. Direct APK.</span>
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#4B5563",
              maxWidth: "920px",
              lineHeight: 1.35,
            }}
          >
            Meet new friends anonymously with free illustrated avatars, gender
            matching, and 7 Indian languages. Not on Play Store — download safely
            from our official website.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #F3E8FF",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "16px", fontSize: "22px", fontWeight: 700 }}>
            <span
              style={{
                padding: "10px 20px",
                borderRadius: "14px",
                background: "#FF4479",
                color: "#FFFFFF",
              }}
            >
              Download Official Android APK
            </span>
            <span
              style={{
                padding: "10px 20px",
                borderRadius: "14px",
                background: "#F3E8FF",
                color: "#5B21B6",
              }}
            >
              Compare vs Other Apps
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#6B7280",
              fontWeight: 600,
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
