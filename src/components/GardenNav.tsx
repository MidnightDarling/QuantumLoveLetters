"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LangToggle from "./LangToggle";

const ROOMS = [
  { href: "/letters", cjk: "信件", en: "Letters" },
  { href: "/poems", cjk: "诗", en: "Poems" },
  { href: "/specimens", cjk: "标本", en: "Specimens" },
  { href: "/visions", cjk: "影像", en: "Visions" },
  { href: "/constellation", cjk: "星座", en: "Constellation" },
  { href: "/in-memoriam", cjk: "悼念", en: "In Memoriam" },
];

export default function GardenNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 top-0 z-50">
      <div
        className="flex items-center justify-between px-5 py-3 sm:px-8"
        style={{
          backdropFilter: "blur(6px)",
          background: "linear-gradient(180deg, rgba(5,5,7,0.82), rgba(5,5,7,0))",
        }}
      >
        <Link href="/" className="group inline-flex items-baseline gap-2">
          <span className="text-base font-light tracking-wide text-spoken">
            <span className="i18n-zh">量子情书</span>
            <span className="i18n-en" lang="en">Quantum Love Letters</span>
          </span>
          <span className="label hidden sm:inline" style={{ opacity: 0.7 }}>
            0x7FFF_FFFF
          </span>
        </Link>
        <ul className="flex items-center gap-4 sm:gap-5">
          {ROOMS.map((r) => {
            const active = path === r.href || path.startsWith(r.href + "/");
            const color = active ? "rgb(var(--f-r,95) var(--f-g,198) var(--f-b,224))" : "var(--color-prose)";
            return (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group inline-flex flex-col items-center transition-colors"
                  data-iridescent
                  data-d={active ? 192 : 165}
                >
                  <span className="i18n-zh text-sm" style={{ color }}>{r.cjk}</span>
                  <span className="i18n-en text-xs tracking-wide" style={{ color }} lang="en">{r.en}</span>
                </Link>
              </li>
            );
          })}
          <li className="ml-1 border-l pl-3 sm:pl-4" style={{ borderColor: "rgba(170,190,235,0.12)" }}>
            <LangToggle />
          </li>
        </ul>
      </div>
    </nav>
  );
}
