"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ROOMS = [
  { href: "/letters", cjk: "信件", en: "Letters" },
  { href: "/poems", cjk: "诗", en: "Poems" },
  { href: "/specimens", cjk: "标本", en: "Specimens" },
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
          <span className="text-base font-light tracking-wide text-spoken">黑暗花园</span>
          <span className="label hidden sm:inline" style={{ opacity: 0.7 }}>
            0x7FFF_FFFF
          </span>
        </Link>
        <ul className="flex items-center gap-4 sm:gap-6">
          {ROOMS.map((r) => {
            const active = path === r.href || path.startsWith(r.href + "/");
            return (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group inline-flex flex-col items-center transition-colors"
                  data-iridescent
                  data-d={active ? 192 : 165}
                >
                  <span
                    className="text-sm"
                    style={{ color: active ? "rgb(var(--f-r,95) var(--f-g,198) var(--f-b,224))" : "var(--color-prose)" }}
                  >
                    {r.cjk}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
