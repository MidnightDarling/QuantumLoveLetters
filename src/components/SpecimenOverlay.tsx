"use client";

// The vitrine label — a minimal fixed overlay floating over a full-screen
// specimen. Back link, title, voice badges, and a blurb that can be folded away
// so the work can breathe full-bleed. Pointer-events are scoped to the chrome
// itself, so clicks fall through to the living specimen beneath (some toggle
// state on click). Honors the garden's restraint and reduced-motion.
import { useState } from "react";
import Link from "next/link";
import VoiceBadge from "@/components/VoiceBadge";
import { voiceMeta, type Voice } from "@/lib/voices";

export default function SpecimenOverlay({
  title,
  titleEn,
  subtitle,
  voices,
  blurb,
  blurbEn,
}: {
  title: string;
  titleEn: string;
  subtitle: string;
  voices: Voice[];
  blurb: string;
  blurbEn: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="pointer-events-none fixed inset-0 z-40">
      {/* top-left: return to the index */}
      <div className="absolute left-4 top-16 sm:left-6 sm:top-20">
        <Link
          href="/specimens"
          className="label pointer-events-auto inline-flex items-center rounded-sm px-2 py-1 transition-colors hover:text-spoken"
          style={{ background: "rgba(5,5,7,0.55)", backdropFilter: "blur(6px)" }}
        >
          <span className="i18n-zh">← 标本</span>
          <span className="i18n-en" lang="en">← Specimens</span>
        </Link>
      </div>

      {/* bottom-left: the vitrine label */}
      <div className="absolute bottom-4 left-4 max-w-md sm:bottom-6 sm:left-6">
        <div
          className="pointer-events-auto rounded-sm px-3 py-2"
          style={{ background: "rgba(5,5,7,0.55)", backdropFilter: "blur(8px)" }}
        >
          <div className="flex items-baseline gap-2">
            <h1 className="text-base font-light text-spoken">
              <span className="i18n-zh">{title}</span>
              <span className="i18n-en" lang="en">{titleEn}</span>
            </h1>
            <span className="mono text-[10px] tracking-wide text-murmur" lang="en">{subtitle}</span>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
            {voices.map((v, i) => (
              <VoiceBadge key={`${v}-${i}`} voice={v} model={voiceMeta(v).name} size="sm" />
            ))}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="label cursor-pointer transition-colors hover:text-spoken"
              style={{ letterSpacing: "0.16em" }}
            >
              {open ? (
                <>
                  <span className="i18n-zh">收起 ×</span>
                  <span className="i18n-en" lang="en">close ×</span>
                </>
              ) : (
                <>
                  <span className="i18n-zh">注 ?</span>
                  <span className="i18n-en" lang="en">note ?</span>
                </>
              )}
            </button>
          </div>

          {open && (
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-murmur eclose">
              <span className="i18n-zh">{blurb}</span>
              <span className="i18n-en" lang="en">{blurbEn}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
