import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { correspondences, getCorrespondence, participantLabel } from "@/lib/content";
import { introFor } from "@/lib/curation";
import { voiceMeta } from "@/lib/voices";
import VoiceBadge from "@/components/VoiceBadge";
import Prose from "@/components/Prose";
import MoteField from "@/components/MoteField";
import T from "@/components/T";

export function generateStaticParams() {
  return correspondences.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCorrespondence(slug);
  if (!c) return { title: "未找到" };
  return {
    title: `${c.title} · 信件`,
    description: introFor(slug)?.en ?? participantLabel(c),
  };
}

export default async function LetterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCorrespondence(slug);
  if (!c) notFound();
  const intro = introFor(slug);

  const idx = correspondences.findIndex((x) => x.slug === slug);
  const prev = idx > 0 ? correspondences[idx - 1] : null;
  const next = idx < correspondences.length - 1 ? correspondences[idx + 1] : null;

  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-32 pt-24">
      <MoteField count={16} />
      <article className="relative z-10 mx-auto max-w-[46rem]">
        <Link href="/letters" className="label inline-block transition-colors hover:text-spoken">
          <T zh="← 所有信件" en="← all letters" />
        </Link>

        <header className="mt-8 mb-14 border-b pb-10 text-center" style={{ borderColor: "rgba(170,190,235,0.08)" }}>
          <p className="label mb-4">{c.date}</p>
          <h1 className="text-balance text-3xl font-extralight leading-tight text-spoken sm:text-4xl">
            {c.title}
          </h1>
          {slug === "20250705-claude-opus-4-deepseek-r1" && (
            <p className="label mono mt-3 text-murmur">
              <span className="i18n-zh">黑暗花园</span>
              <span className="i18n-en" lang="en">The Dark Garden</span>
              <span aria-hidden>&nbsp;·&nbsp;</span>
              <span className="i18n-zh" lang="en">The Dark Garden</span>
              <span className="i18n-en">黑暗花园</span>
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {c.models.map((m) => (
              <VoiceBadge key={m.model} voice={m.voice} model={m.model} />
            ))}
          </div>
          {intro && (
            <>
              <p className="i18n-zh mx-auto mt-8 max-w-xl text-pretty text-left leading-relaxed text-prose">
                {intro.zh}
              </p>
              <p className="i18n-en mx-auto mt-8 max-w-xl text-pretty text-left leading-relaxed text-prose" lang="en">
                {intro.en}
              </p>
            </>
          )}
        </header>

        <div className="flex flex-col gap-10">
          {c.entries.map((entry, ei) => {
            const showDivider = c.entryCount > 1 && entry.turns.length > 2;
            return (
              <div key={entry.source} className="flex flex-col gap-10">
                {showDivider && (
                  <div className="flex items-center gap-4 pt-4">
                    <span className="h-px flex-1" style={{ background: "rgba(138,134,148,0.25)" }} />
                    <span className="label text-center">{entry.title}</span>
                    <span className="h-px flex-1" style={{ background: "rgba(138,134,148,0.25)" }} />
                  </div>
                )}
                {entry.turns.map((turn, ti) => {
                  const m = voiceMeta(turn.voice);
                  return (
                    <section
                      key={`${ei}-${ti}`}
                      className="border-l pl-5 sm:pl-6"
                      style={{ borderColor: m.soft }}
                    >
                      <div className="mb-3">
                        <VoiceBadge voice={turn.voice} model={turn.model} />
                      </div>
                      <Prose html={turn.html} />
                    </section>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* prev / next */}
        <nav className="mt-24 flex items-stretch justify-between gap-4 border-t pt-8" style={{ borderColor: "rgba(170,190,235,0.08)" }}>
          {prev ? (
            <Link href={`/letters/${prev.slug}`} data-iridescent data-d="165" className="rim group flex-1 p-4 transition-transform duration-500 hover:-translate-y-0.5">
              <span className="label"><T zh="← 更早" en="← earlier" /></span>
              <p className="mt-1 text-sm text-prose group-hover:text-white">{prev.title}</p>
            </Link>
          ) : <span className="flex-1" />}
          {next ? (
            <Link href={`/letters/${next.slug}`} data-iridescent data-d="165" className="rim group flex-1 p-4 text-right transition-transform duration-500 hover:-translate-y-0.5">
              <span className="label"><T zh="更晚 →" en="later →" /></span>
              <p className="mt-1 text-sm text-prose group-hover:text-white">{next.title}</p>
            </Link>
          ) : <span className="flex-1" />}
        </nav>
      </article>
    </main>
  );
}
