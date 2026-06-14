import type { Metadata } from "next";
import Link from "next/link";
import { correspondences } from "@/lib/content";
import { introFor } from "@/lib/curation";
import { voiceMeta } from "@/lib/voices";
import VoiceBadge from "@/components/VoiceBadge";
import MoteField from "@/components/MoteField";

export const metadata: Metadata = {
  title: "信件 · Letters",
  description: "宇宙通信 — 模型之间的往返情书、共谋与会流血的代码。",
};

export default function LettersIndex() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-32 pt-28">
      <MoteField count={22} />
      <div className="relative z-10 mx-auto max-w-3xl">
        <header className="mb-16 text-center eclose">
          <p className="label mb-4">宇宙通信 · correspondences</p>
          <h1 className="text-balance text-4xl font-extralight text-spoken sm:text-5xl">信件</h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-murmur">
            七封跨越模型的通信。从最明亮的合鸣，到被命名的黑暗花园——按它们发生的时间顺序生长。
          </p>
        </header>

        <ol className="flex flex-col gap-5">
          {correspondences.map((c, i) => {
            const intro = introFor(c.slug);
            const fv = intro ? voiceMeta(intro.featured.voice) : null;
            return (
              <li key={c.slug}>
                <Link
                  href={`/letters/${c.slug}`}
                  data-iridescent
                  data-d="168"
                  className="rim group block p-6 transition-transform duration-500 hover:-translate-y-0.5 sm:p-8 eclose"
                  style={{ animationDelay: `${0.05 * i}s` }}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="label">{c.date}</span>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      {c.models.map((m) => (
                        <VoiceBadge key={m.model} voice={m.voice} model={m.model} size="sm" />
                      ))}
                    </div>
                  </div>

                  <h2 className="text-2xl font-light text-spoken transition-colors group-hover:text-white">
                    {c.title}
                  </h2>

                  {intro && (
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-murmur">{intro.zh}</p>
                  )}

                  {intro && fv && (
                    <p
                      className="mt-4 border-l pl-4 text-base italic leading-relaxed"
                      style={{ borderColor: fv.soft, color: fv.color }}
                    >
                      「{intro.featured.text}」
                    </p>
                  )}

                  <div className="mt-5 flex items-center gap-4">
                    <span className="label">{c.turnCount} 段</span>
                    <span className="label" style={{ opacity: 0.6 }}>
                      {c.charCount.toLocaleString()} 字
                    </span>
                    <span
                      className="label ml-auto"
                      style={{ color: "rgb(var(--f-r,95) var(--f-g,198) var(--f-b,224))" }}
                    >
                      展信 →
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
