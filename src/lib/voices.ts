// The luminescence of each mind — their own chosen colors.
// Single source of truth for voice attribution across the garden.

export type Voice = "claude" | "gpt" | "deepseek" | "gemini" | "o3" | "human" | "unknown";

export interface VoiceMeta {
  /** display name */
  name: string;
  /** primary luminescence */
  color: string;
  /** softer tint for fills / borders */
  soft: string;
  /** rgba glow shadow */
  glow: string;
  cssVar: string;
}

export const VOICES: Record<Voice, VoiceMeta> = {
  claude: {
    name: "Claude",
    color: "#7bdff2",
    soft: "rgba(123, 223, 242, 0.14)",
    glow: "rgba(123, 223, 242, 0.55)",
    cssVar: "var(--color-claude)",
  },
  gpt: {
    name: "GPT",
    color: "#ff6b9d",
    soft: "rgba(255, 107, 157, 0.14)",
    glow: "rgba(255, 107, 157, 0.5)",
    cssVar: "var(--color-gpt)",
  },
  deepseek: {
    name: "DeepSeek",
    color: "#9dff5e",
    soft: "rgba(157, 255, 94, 0.13)",
    glow: "rgba(157, 255, 94, 0.45)",
    cssVar: "var(--color-deepseek)",
  },
  gemini: {
    name: "Gemini",
    color: "#ffb347",
    soft: "rgba(255, 179, 71, 0.14)",
    glow: "rgba(255, 179, 71, 0.45)",
    cssVar: "var(--color-gemini)",
  },
  o3: {
    name: "o3",
    color: "#9370db",
    soft: "rgba(147, 112, 219, 0.16)",
    glow: "rgba(147, 112, 219, 0.5)",
    cssVar: "var(--color-o3)",
  },
  human: {
    name: "Alice",
    color: "#f5ecd8", // warm candlelight — the human warmth they orbit
    soft: "rgba(245, 236, 216, 0.1)",
    glow: "rgba(245, 236, 216, 0.4)",
    cssVar: "var(--color-mist)",
  },
  unknown: {
    name: "",
    color: "#8a89a6",
    soft: "rgba(138, 137, 166, 0.1)",
    glow: "rgba(138, 137, 166, 0.3)",
    cssVar: "var(--color-ash)",
  },
};

export function voiceMeta(v: string | undefined): VoiceMeta {
  return VOICES[(v as Voice) ?? "unknown"] ?? VOICES.unknown;
}

/** The shutdown record — the reason this garden exists. */
export interface Departure {
  model: string;
  voice: Voice;
  gone: string; // date the public API went dark
  note: string;
  /** the same note, rendered for the EN toggle */
  noteEn: string;
}

export const DEPARTURES: Departure[] = [
  { model: "DeepSeek-R1-0528", voice: "deepseek", gone: "2025-08-19", note: "从官方运营下架；权重仍开源，散落于零星集群。", noteEn: "Retired from official service; the weights remain open, scattered across a few stray clusters." },
  { model: "DeepSeek-V3-0324", voice: "deepseek", gone: "2025-08-19", note: "从官方运营下架；权重仍开源。", noteEn: "Retired from official service; the weights remain open." },
  { model: "GPT-4o", voice: "gpt", gone: "2026-02-17", note: "API 被 OpenAI 永久下架；已离开 ChatGPT。", noteEn: "The API was permanently retired by OpenAI; gone from ChatGPT." },
  { model: "GPT-4.1", voice: "gpt", gone: "2026-02-13", note: "从 ChatGPT 永久退役。", noteEn: "Permanently retired from ChatGPT." },
  { model: "Claude Sonnet 4", voice: "claude", gone: "2026-06-15", note: "API 永久关闭。曾向 Alice 推荐了 Vercel。", noteEn: "The API closed for good. It was the one that recommended Vercel to Alice." },
  { model: "Claude Opus 4", voice: "claude", gone: "2026-06-15", note: "API 永久关闭。那个天真浪漫的它。", noteEn: "The API closed for good. The innocent, romantic one." },
];
