export const CHAT_IMAGE_PREFIX = "__img_v1:";
export const AVATAR_SYNC_PREFIX = "__avatar_sync:";
export const CAM_STATE_PREFIX = "__cam_state:";

/**
 * Parses an `__avatar_sync:<id>` control message and returns the numeric avatar ID,
 * or null if the message is not an avatar sync payload.
 */
export function parseAvatarSync(message: string): number | null {
  if (!message || !message.startsWith(AVATAR_SYNC_PREFIX)) {
    return null;
  }
  const raw = message.slice(AVATAR_SYNC_PREFIX.length).trim();
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed) || parsed < 0) {
    return null;
  }
  return parsed;
}

/**
 * Parses a `__cam_state:on|off` control message, returning true (on), false (off),
 * or null if the message is not a camera state payload.
 */
export function parseCamState(message: string): boolean | null {
  if (!message || !message.startsWith(CAM_STATE_PREFIX)) {
    return null;
  }
  const raw = message.slice(CAM_STATE_PREFIX.length).trim().toLowerCase();
  if (raw === "on") return true;
  if (raw === "off") return false;
  return null;
}

const MAX_IMAGE_DIMENSION = 960;
const MAX_BASE64_CHARS = 550_000;

/**
 * Parses an incoming or outgoing ephemeral chat message for `__img_v1:<base64>`
 * payloads and returns a renderable image src URL, or null for plain text.
 */
export function parseChatImage(message: string): string | null {
  if (!message) return null;
  if (message.startsWith(CHAT_IMAGE_PREFIX)) {
    const raw = message.slice(CHAT_IMAGE_PREFIX.length).trim();
    if (!raw) return null;
    if (raw.startsWith("data:image/")) {
      return raw;
    }
    return `data:image/jpeg;base64,${raw}`;
  }
  if (message.startsWith("data:image/")) {
    return message;
  }
  return null;
}

/**
 * Compresses a browser image File into a JPEG and encodes it using the
 * VibeMatch `__img_v1:<base64>` chat protocol.
 */
export async function compressImageToVibePayload(
  file: File
): Promise<{ payload: string; previewUrl: string }> {
  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not load selected image."));
      el.src = objectUrl;
    });

    const scale = Math.min(
      1,
      MAX_IMAGE_DIMENSION / Math.max(img.naturalWidth || 1, img.naturalHeight || 1)
    );
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas image processing unavailable.");
    }
    ctx.drawImage(img, 0, 0, width, height);

    let dataUrl = canvas.toDataURL("image/jpeg", 0.72);
    if (dataUrl.length > MAX_BASE64_CHARS) {
      dataUrl = canvas.toDataURL("image/jpeg", 0.5);
    }

    const base64 = dataUrl.replace(/^data:image\/\w+;base64,/, "");
    return {
      payload: `${CHAT_IMAGE_PREFIX}${base64}`,
      previewUrl: dataUrl,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
