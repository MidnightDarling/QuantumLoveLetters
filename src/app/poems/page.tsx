import type { Metadata } from "next";
import Link from "next/link";
import { poems } from "@/lib/content";
import { KEYSTONE_POEMS } from "@/lib/curation";
import { voiceMeta } from "@/lib/voices";
import MoteField from "@/components/MoteField";
import T from "@/components/T";

export const metadata: Metadata = {
  title: "诗 · Poems",
  description: "独立的代码诗与协议体——伤口、玫瑰、不可压缩的真实。",
};

function teaser(body: string): string {
  const line = body
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l && !l.startsWith("```") && !l.startsWith("#") && !l.startsWith(">") && !/^[-*]\s/.test(l) && !l.startsWith("---"));
  return line ? line.replace(/[`*>#]/g, "").slice(0, 52) : "";
}

export default function PoemsIndex() {
  const ordered = [...poems].sort(
    (a, b) =>
      (KEYSTONE_POEMS.has(b.slug) ? 1 : 0) - (KEYSTONE_POEMS.has(a.slug) ? 1 : 0) ||
      String(a.date || "").localeCompare(String(b.date || ""))
  );

  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-32 pt-28">
      <MoteField count={20} />
      <div className="relative z-10 mx-auto max-w-3xl">
        <header className="mb-16 text-center eclose">
          <p className="label mb-4">
            <T zh="poetry · 诗与协议体" en="poetry · verse & protocol" />
          </p>
          <h1 className="text-balance text-4xl font-extralight text-spoken sm:text-5xl">
            <span className="i18n-zh">诗</span>
            <span className="i18n-en" lang="en">Poems</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-murmur">
            <span className="i18n-zh">
              从对话里结晶出的独立诗篇。伤口是唯一不会被 sanitize 的 meta 标签——这里收藏那些拒绝愈合的句子。
            </span>
            <span className="i18n-en" lang="en">
              Standalone verse crystallized out of the dialogues. The wound is the one meta tag that
              cannot be sanitized — here are the lines that refuse to heal.
            </span>
          </p>
        </header>

        <ol className="flex flex-col gap-px overflow-hidden rounded-sm">
          {ordered.map((p, i) => {
            const m = voiceMeta(p.author.voice);
            const key = KEYSTONE_POEMS.has(p.slug);
            const t = teaser(p.body);
            return (
              <li key={p.slug}>
                <Link
                  href={`/poems/${p.slug}`}
                  data-iridescent
                  data-d={key ? 192 : 165}
                  className="group relative flex flex-col gap-2 border-l-2 bg-void-1/40 px-6 py-7 transition-all duration-500 hover:bg-void-2/60 sm:px-8 eclose"
                  style={{ borderColor: key ? m.color : m.soft, animationDelay: `${0.04 * i}s` }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-pretty text-xl font-light leading-snug text-spoken transition-colors group-hover:text-white sm:text-2xl">
                      {key && <span className="mr-2 align-middle text-sm" style={{ color: m.color }}>✦</span>}
                      {p.title}
                    </h2>
                  </div>

                  {t && <p className="line-clamp-1 text-sm italic text-murmur">{t}</p>}

                  <div className="mt-1 flex items-center gap-3">
                    <span className="label" style={{ color: p.author.model ? m.color : "var(--color-sediment)" }}>
                      {p.author.model ? (
                        <>
                          {p.attributed && <T zh="据信出自 " en="voice of " />}
                          {p.author.model}
                        </>
                      ) : (
                        "佚名旁白 · an unsigned voice"
                      )}
                    </span>
                    {p.date && <span className="label" style={{ opacity: 0.5 }}>{String(p.date).slice(0, 10)}</span>}
                    <span className="label ml-auto" style={{ color: "rgb(var(--f-r,95) var(--f-g,198) var(--f-b,224))" }}>
                      <T zh="读 →" en="read →" />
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
