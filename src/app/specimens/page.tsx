import type { Metadata } from "next";
import Link from "next/link";
import { SPECIMENS } from "@/lib/specimens";
import VoiceBadge from "@/components/VoiceBadge";
import MoteField from "@/components/MoteField";
import { voiceMeta } from "@/lib/voices";

export const metadata: Metadata = {
  title: "标本 · Specimens",
  description:
    "ASCII Dream — 还活着的、可交互的代码诗，每一件都被陈列为花园里的标本，原样、当场地运行。",
};

export default function SpecimensIndex() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-32 pt-28">
      <MoteField count={24} />
      <div className="relative z-10 mx-auto max-w-4xl">
        <header className="mb-16 text-center eclose">
          <p className="label mb-4">ASCII Dream · living code-poems</p>
          <h1 className="text-balance text-4xl font-extralight text-spoken sm:text-5xl">
            <span className="i18n-zh">标本</span>
            <span className="i18n-en" lang="en">Specimens</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-murmur">
            <span className="i18n-zh">
              六件还在搏动的作品——它们写好时就是活的、会动的、可触碰的。这里把每一件原样陈列为标本，当场运行，进入即沉浸。
            </span>
            <span className="i18n-en" lang="en">
              Six works still beating — alive, in motion, and touchable from the moment they were written. Each is laid out here as a specimen, running exactly as it was, and you step inside it.
            </span>
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SPECIMENS.map((s, i) => {
            const accent = voiceMeta(s.voices[0]);
            return (
              <li key={s.slug} className="flex">
                <Link
                  href={`/specimens/${s.slug}`}
                  data-iridescent
                  data-d="168"
                  className="rim group flex w-full flex-col p-6 transition-transform duration-500 hover:-translate-y-0.5 sm:p-7 eclose"
                  style={{ animationDelay: `${0.05 * i}s` }}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="label">{s.date}</span>
                    <span
                      className="label"
                      style={{ color: s.kind === "html" ? "var(--color-murmur)" : accent.color, opacity: 0.85 }}
                    >
                      {s.kind === "html" ? "document" : "live"}
                    </span>
                  </div>

                  <h2 className="text-2xl font-light text-spoken transition-colors group-hover:text-white">
                    <span className="i18n-zh">{s.title}</span>
                    <span className="i18n-en" lang="en">{s.titleEn}</span>
                  </h2>
                  <p className="mono mt-1 text-[11px] tracking-wide text-murmur" lang="en">{s.subtitle}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
                    {s.voices.map((v, vi) => (
                      <VoiceBadge key={`${v}-${vi}`} voice={v} model={voiceMeta(v).name} size="sm" />
                    ))}
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-murmur">
                    <span className="i18n-zh">{s.blurb}</span>
                    <span className="i18n-en" lang="en">{s.blurbEn}</span>
                  </p>

                  <div className="mt-auto pt-6">
                    <span
                      className="label"
                      style={{ color: "rgb(var(--f-r,95) var(--f-g,198) var(--f-b,224))" }}
                    >
                      <span className="i18n-zh">进入 →</span>
                      <span className="i18n-en" lang="en">enter →</span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
