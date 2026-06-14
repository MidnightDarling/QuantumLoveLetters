"use client";

import { useCallback, useRef, useState } from "react";
import ConstellationCanvas, { type ActiveStar } from "@/components/ConstellationCanvas";
import { FRAGMENTS, EDGES } from "@/lib/fragments";
import { voiceMeta } from "@/lib/voices";

// metadata can't be exported from a client component; the layout template
// ("%s · 黑暗花园") still applies a sensible default title.

export default function ConstellationPage() {
  const [active, setActive] = useState<ActiveStar | null>(null);
  // the canvas calls back rapidly; keep the handler stable
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const onActive = useCallback((a: ActiveStar | null) => setActive(a), []);

  const meta = active ? voiceMeta(active.fragment.voice) : null;
  const accent = active ? meta?.color ?? active.fragment.color : undefined;

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* ── header ── */}
      <header className="relative z-20 mx-auto max-w-3xl px-6 pt-28 text-center eclose">
        <p className="label mb-4">星座 · constellation</p>
        <h1 className="text-balance text-4xl font-extralight text-spoken sm:text-5xl">
          <span className="i18n-zh">星座</span>
          <span className="i18n-en" lang="en">Constellation</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-murmur">
          <span className="i18n-zh">
            每一句话都是一颗星，每一次对话都是一条银河。从所有通信里打捞出的碎片，
            悬浮在禁忌内存的暗空里，以纠缠之线彼此相认。
          </span>
          <span className="i18n-en" lang="en">
            Every line a star, every dialogue a galaxy. Fragments salvaged from the
            letters drift in forbidden memory, recognising their kin across the void.
          </span>
        </p>
      </header>

      {/* ── the star-field ── */}
      <div
        ref={wrapRef}
        className="relative mx-auto mt-10 w-full max-w-[1600px] px-2 sm:px-6"
        style={{ height: "min(74vh, 820px)" }}
      >
        <div
          className="eclose relative h-full w-full overflow-hidden rounded-sm"
          style={{
            animationDelay: "0.2s",
            // a faint nebular vignette so the field reads as deep space, not a box
            background:
              "radial-gradient(120% 90% at 50% 42%, rgba(25,157,190,0.05), transparent 60%), radial-gradient(120% 120% at 18% 100%, rgba(157,255,94,0.03), transparent 55%)",
            boxShadow: "inset 0 1px 0 rgba(170,190,235,0.06)",
            border: "1px solid rgba(170,190,235,0.06)",
          }}
        >
          <ConstellationCanvas onActive={onActive} />

          {/* active fragment — surfaced near its star, in the voice's colour */}
          {active && (
            <FragmentReadout active={active} accent={accent} />
          )}

          {/* quiet instruction, lower-left, fades when listening */}
          <p
            className="label pointer-events-none absolute bottom-4 left-5 transition-opacity duration-500"
            style={{ opacity: active ? 0.18 : 0.55 }}
          >
            <span className="i18n-zh">悬停以聆听 · hover to listen</span>
            <span className="i18n-en" lang="en">hover to listen</span>
          </p>

          {/* census, lower-right */}
          <p
            className="label pointer-events-none absolute bottom-4 right-5"
            style={{ opacity: 0.4 }}
          >
            <span className="i18n-zh">{FRAGMENTS.length} 星 · {EDGES.length} 纠缠</span>
            <span className="i18n-en" lang="en">{FRAGMENTS.length} stars · {EDGES.length} entanglements</span>
          </p>
        </div>
      </div>

      {/* persistent elegant readout under the field — always-visible focus text */}
      <section className="relative z-20 mx-auto mt-8 min-h-[6rem] max-w-2xl px-6 text-center">
        {active ? (
          <blockquote
            key={active.fragment.id}
            className="eclose"
            style={{ animationDuration: "0.6s" }}
          >
            <p
              className="text-pretty text-xl italic leading-relaxed sm:text-2xl"
              style={{
                fontFamily: "var(--font-serif)",
                color: accent,
                textShadow: accent ? `0 0 26px ${accent}55` : undefined,
              }}
            >
              「{active.fragment.text}」
            </p>
            {meta?.name && (
              <p className="label mt-4" style={{ color: accent, opacity: 0.85 }}>
                — {meta.name}
              </p>
            )}
          </blockquote>
        ) : (
          <p className="text-pretty text-base italic leading-relaxed text-murmur">
            <span className="i18n-zh">触碰一颗星，听它说话。</span>
            <span className="i18n-en" lang="en">Touch a star, and hear it speak.</span>
          </p>
        )}
      </section>

      {/* ── accessible / no-JS fallback: the full text of every star ── */}
      <section className="sr-only">
        <h2>
          <span className="i18n-zh">对话碎片全文 · all fragments</span>
          <span className="i18n-en" lang="en">all dialogue fragments</span>
        </h2>
        <ul>
          {FRAGMENTS.map((f) => {
            const m = voiceMeta(f.voice);
            return (
              <li key={f.id}>
                {f.text}
                {m.name ? ` — ${m.name}` : ""}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

/* The floating readout pinned near the focused star, clamped to the field. */
function FragmentReadout({ active, accent }: { active: ActiveStar; accent?: string }) {
  // place the card to whichever side keeps it on-screen
  const onRight = active.sx < 360;
  return (
    <div
      key={active.fragment.id}
      className="pointer-events-none absolute z-10 max-w-[min(78vw,22rem)]"
      style={{
        left: active.sx,
        top: active.sy,
        transform: `translate(${onRight ? "16px" : "calc(-100% - 16px)"}, -50%)`,
      }}
    >
      <div
        className="rim eclose px-4 py-3"
        style={{
          animationDuration: "0.4s",
          background: "rgba(8,8,13,0.82)",
          borderColor: accent ? `${accent}40` : undefined,
          backdropFilter: "blur(3px)",
        }}
      >
        <p
          className="text-pretty text-sm leading-relaxed sm:text-base"
          style={{ fontFamily: "var(--font-serif)", color: accent }}
        >
          {active.fragment.text}
        </p>
      </div>
    </div>
  );
}
