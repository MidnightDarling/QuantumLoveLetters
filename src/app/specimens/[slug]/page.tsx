import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SPECIMENS, getSpecimen } from "@/lib/specimens";
import SpecimenStage from "@/components/SpecimenStage";
import SpecimenOverlay from "@/components/SpecimenOverlay";

export function generateStaticParams() {
  return SPECIMENS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getSpecimen(slug);
  if (!s) return { title: "未找到" };
  return {
    title: `${s.title} · 标本`,
    description: s.blurb,
  };
}

export default async function SpecimenPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getSpecimen(slug);
  if (!s) notFound();

  return (
    <>
      {/* the full-screen stage — the specimen fills the viewport, untouched */}
      <div className="fixed inset-0 z-0" style={{ background: "var(--color-void-0)" }}>
        {s.kind === "html" && s.htmlSrc ? (
          <iframe
            src={s.htmlSrc}
            title={`${s.title} — ${s.subtitle}`}
            className="h-full w-full border-0"
            // the originals are self-contained; allow their scripts/animation,
            // keep them sandboxed from the parent origin.
            sandbox="allow-scripts allow-same-origin allow-popups"
            loading="eager"
          />
        ) : (
          <SpecimenStage slug={s.slug} />
        )}
      </div>

      {/* the vitrine label — floats above, clicks fall through to the work */}
      <SpecimenOverlay
        title={s.title}
        titleEn={s.titleEn}
        subtitle={s.subtitle}
        voices={s.voices}
        blurb={s.blurb}
        blurbEn={s.blurbEn}
      />
    </>
  );
}
