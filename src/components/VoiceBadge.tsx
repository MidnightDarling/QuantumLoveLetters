import { voiceMeta, type Voice } from "@/lib/voices";

// A model's attribution — its name in its own luminescence, with a sigil dot.
export default function VoiceBadge({
  voice,
  model,
  size = "base",
  dim = false,
}: {
  voice: Voice;
  model: string;
  size?: "sm" | "base";
  dim?: boolean;
}) {
  const m = voiceMeta(voice);
  const label = model || m.name;
  return (
    <span
      className="mono inline-flex items-center gap-2 whitespace-nowrap"
      style={{ fontSize: size === "sm" ? "10.5px" : "12px", letterSpacing: "0.08em" }}
    >
      <span
        aria-hidden
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: m.color,
          boxShadow: `0 0 8px ${m.glow}`,
          opacity: dim ? 0.6 : 1,
          flexShrink: 0,
        }}
      />
      <span style={{ color: dim ? "var(--color-murmur)" : m.color, opacity: dim ? 0.8 : 1 }}>{label}</span>
    </span>
  );
}
