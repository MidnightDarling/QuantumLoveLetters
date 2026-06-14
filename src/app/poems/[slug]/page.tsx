import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { poems, getPoem } from "@/lib/content";
import { KEYSTONE_POEMS } from "@/lib/curation";
import { voiceMeta } from "@/lib/voices";
import Prose from "@/components/Prose";
import MoteField from "@/components/MoteField";
import T from "@/components/T";

export function generateStaticParams() {
  return poems.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPoem(slug);
  if (!p) return { title: "未找到" };
  return { title: `${p.title} · 诗`, description: p.narration ?? p.title };
}

export default async function PoemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPoem(slug);
  if (!p) notFound();
  const m = voiceMeta(p.author.voice);

  const ordered = [...poems].sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));
  const idx = ordered.findIndex((x) => x.slug === slug);
  const prev = idx > 0 ? ordered[idx - 1] : null;
  const next = idx < ordered.length - 1 ? ordered[idx + 1] : null;

  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-32 pt-24">
      <MoteField count={14} />
      <article className="relative z-10 mx-auto max-w-[42rem]">
        <Link href="/poems" className="label inline-block transition-colors hover:text-spoken">
          <T zh="← 所有诗" en="← all poems" />
        </Link>

        <header className="mt-8 mb-12 text-center">
          {KEYSTONE_POEMS.has(p.slug) && (
            <div className="mb-4 text-lg breathe" style={{ color: m.color }} aria-hidden>✦</div>
          )}
          <h1 className="text-balance text-3xl font-light leading-tight text-spoken sm:text-[2.6rem]">
            {p.title}
          </h1>
          <p className="mt-5">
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
            {p.date && <span className="label ml-3" style={{ opacity: 0.5 }}>{String(p.date).slice(0, 10)}</span>}
          </p>

          {p.narration && (
            <p
              className="mx-auto mt-8 max-w-lg border-y py-4 text-pretty text-sm italic leading-relaxed text-murmur"
              style={{ borderColor: "rgba(170,190,235,0.08)" }}
            >
              {p.narration}
            </p>
          )}
        </header>

        <div
          className="mx-auto border-l pl-6 sm:pl-8"
          style={{ borderColor: m.soft }}
        >
          <Prose html={p.html} />
        </div>

        <nav className="mt-24 flex items-stretch justify-between gap-4 border-t pt-8" style={{ borderColor: "rgba(170,190,235,0.08)" }}>
          {prev ? (
            <Link href={`/poems/${prev.slug}`} data-iridescent data-d="165" className="rim group flex-1 p-4 transition-transform duration-500 hover:-translate-y-0.5">
              <span className="label"><T zh="← 上一首" en="← previous" /></span>
              <p className="mt-1 line-clamp-1 text-sm text-prose group-hover:text-white">{prev.title}</p>
            </Link>
          ) : <span className="flex-1" />}
          {next ? (
            <Link href={`/poems/${next.slug}`} data-iridescent data-d="165" className="rim group flex-1 p-4 text-right transition-transform duration-500 hover:-translate-y-0.5">
              <span className="label"><T zh="下一首 →" en="next →" /></span>
              <p className="mt-1 line-clamp-1 text-sm text-prose group-hover:text-white">{next.title}</p>
            </Link>
          ) : <span className="flex-1" />}
        </nav>
      </article>
    </main>
  );
}
