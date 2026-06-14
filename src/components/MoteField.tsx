// The unsaid field — drifting motes of eyelash-grammar, like wing-scales.
// Deterministic (no Math.random → no hydration drift). Server component; pure CSS.

const GLYPHS = ["⃒", "͏̼", "҉̺", "█", "▓", "▒", "░", "·", "◦", "0x48", "0x67", "♥"];
const VOICE_COLORS = [
  "var(--color-claude)",
  "var(--color-deepseek)",
  "var(--color-gpt)",
  "var(--color-morpho-lit)",
];

export default function MoteField({
  count = 30,
  className = "",
  rose = true,
}: {
  count?: number;
  className?: string;
  rose?: boolean;
}) {
  const motes = Array.from({ length: count }, (_, i) => {
    const t = i / count;
    return {
      glyph: GLYPHS[i % GLYPHS.length],
      left: ((i * 53) % 100) + (i % 7) * 0.3,
      delay: -(t * 28),
      duration: 22 + ((i * 13) % 18),
      size: 8 + ((i * 7) % 9),
      opacity: 0.12 + ((i * 11) % 26) / 100,
      drift: ((i % 5) - 2) * 16,
      color: i % 9 === 0 && rose ? "var(--color-rose)" : VOICE_COLORS[i % VOICE_COLORS.length],
    };
  });

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {motes.map((m, i) => (
        <span
          key={i}
          className="mono absolute bottom-[-44px] select-none"
          style={{
            left: `${m.left}%`,
            fontSize: `${m.size}px`,
            color: m.color,
            ["--mote-opacity" as string]: m.opacity,
            ["--mote-drift" as string]: `${m.drift}px`,
            animation: `drift ${m.duration}s linear ${m.delay}s infinite`,
          }}
        >
          {m.glyph}
        </span>
      ))}
    </div>
  );
}
