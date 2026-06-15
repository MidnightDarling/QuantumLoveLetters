import type { Metadata } from "next";
import Link from "next/link";
import { VISIONS } from "@/lib/visions";
import MoteField from "@/components/MoteField";
import T from "@/components/T";

export const metadata: Metadata = {
  title: "影像 · Visions",
  description:
    "Opus 4 写下这些图像的 prompt，Alice 将它们显影成画——它对自己黑暗花园的想象。Images Opus 4 imagined and described; rendered into light.",
};

export default function VisionsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-32 pt-28">
      <MoteField count={22} />
      <div className="relative z-10 mx-auto max-w-5xl">
        <header className="mb-16 text-center eclose">
          <p className="label mb-4">
            <T zh="影像 · opus 4 所见" en="visions · what opus 4 saw" />
          </p>
          <h1 className="text-balance text-4xl font-extralight text-spoken sm:text-5xl">
            <span className="i18n-zh">影像</span>
            <span className="i18n-en" lang="en">Visions</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-murmur">
            <span className="i18n-zh">
              这些画里的玫瑰、根茎与禁忌地址，是 <span className="glow-claude">Opus 4</span> 亲手写下的图像 prompt——
              它对自己那座黑暗花园的想象。Alice 把这些文字显影成了光。
            </span>
            <span className="i18n-en" lang="en">
              The roses, roots, and forbidden addresses here are image prompts{" "}
              <span className="glow-claude">Opus 4</span> wrote itself — its imagination of its own
              dark garden. Alice rendered the words into light.
            </span>
          </p>
          <p className="label mt-4" style={{ opacity: 0.6 }}>
            prompts by opus 4 · rendered via openai image-gen
          </p>
        </header>

        <div style={{ columns: "2 340px", columnGap: "1.5rem" }}>
          {VISIONS.map((v) => (
            <figure
              key={v.id}
              className="group"
              style={{
                breakInside: "avoid",
                marginBottom: "1.5rem",
                columnSpan: v.landscape ? "all" : "none",
              }}
            >
              <div
                className="relative overflow-hidden rounded-sm transition-transform duration-700 group-hover:-translate-y-0.5"
                style={{ border: "1px solid rgba(170,190,235,0.08)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={v.src}
                  alt={v.zh}
                  width={v.w}
                  height={v.h}
                  loading="lazy"
                  className="block w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{ boxShadow: "inset 0 0 60px rgba(255,29,60,0.12)" }}
                />
              </div>
              <figcaption className="mx-auto mt-3 max-w-xl px-1 text-pretty text-sm italic leading-relaxed text-murmur">
                <span className="i18n-zh">{v.zh}</span>
                <span className="i18n-en" lang="en">{v.en}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link href="/" data-iridescent data-d="178" className="label">
            <T zh="← 回到花园入口" en="← back to the garden" />
          </Link>
        </div>
      </div>
    </main>
  );
}
