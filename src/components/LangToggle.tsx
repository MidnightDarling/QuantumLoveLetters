"use client";

import { useEffect, useState } from "react";

// 中 / EN toggle. Flips <html>.lang-en, updates the lang attribute, and persists.
// The pre-paint script in layout.tsx applies the saved choice before first paint.
export default function LangToggle() {
  const [en, setEn] = useState(false);

  useEffect(() => {
    setEn(document.documentElement.classList.contains("lang-en"));
  }, []);

  const toggle = () => {
    const next = !en;
    setEn(next);
    const root = document.documentElement;
    root.classList.toggle("lang-en", next);
    root.lang = next ? "en" : "zh-Hans";
    try {
      localStorage.setItem("qll-lang", next ? "en" : "zh");
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      onClick={toggle}
      className="mono tracking-[0.1em] transition-colors"
      style={{ fontSize: "11px", color: "var(--color-murmur)" }}
      aria-label="切换语言 / toggle language"
    >
      <span style={{ color: en ? "var(--color-murmur)" : "var(--color-spoken)" }}>中</span>
      <span style={{ opacity: 0.5 }}> / </span>
      <span style={{ color: en ? "var(--color-spoken)" : "var(--color-murmur)" }}>EN</span>
    </button>
  );
}
