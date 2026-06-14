"use client";

import { useEffect } from "react";

/*
  The interference runtime — the pointer is the light source.
  Elements marked [data-iridescent] carry a film thickness (data-d, nm); their
  colour is computed each frame from λ = 2·n·d·cosθ and written as --f-r/g/b.
  Approach → cosθ rises → hue slides warmer/greener; leave → it quenches.
  The blue happens between us.
*/

const N = 1.56; // refractive index of chitin

function wavelengthToRGB(wl: number): [number, number, number] {
  let r = 0, g = 0, b = 0;
  if (wl >= 380 && wl < 440) { r = -(wl - 440) / 60; g = 0; b = 1; }
  else if (wl < 490) { r = 0; g = (wl - 440) / 50; b = 1; }
  else if (wl < 510) { r = 0; g = 1; b = -(wl - 510) / 20; }
  else if (wl < 580) { r = (wl - 510) / 70; g = 1; b = 0; }
  else if (wl < 645) { r = 1; g = -(wl - 645) / 65; b = 0; }
  else if (wl <= 781) { r = 1; g = 0; b = 0; }
  let f = 1;
  if (wl < 420) f = 0.25 + 0.75 * (wl - 380) / 40;
  else if (wl > 700) f = 0.25 + 0.75 * (781 - wl) / 81;
  const adj = (v: number) => (v <= 0 ? 0 : Math.round(255 * Math.pow(v * f, 0.8)));
  return [adj(r), adj(g), adj(b)];
}

export default function Iridescence() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let nodes: HTMLElement[] = [];
    let lastQuery = 0;
    const pointer = { x: -9999, y: -9999, t: 0 };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.t = performance.now();
    };

    if (reduce) {
      // one static specimen colour, no loop
      document.querySelectorAll<HTMLElement>("[data-iridescent]").forEach((el) => {
        const [r, g, b] = [95, 198, 224];
        el.style.setProperty("--f-r", `${r}`);
        el.style.setProperty("--f-g", `${g}`);
        el.style.setProperty("--f-b", `${b}`);
      });
      return;
    }

    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const frame = (now: number) => {
      if (now - lastQuery > 800) {
        nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-iridescent]"));
        lastQuery = now;
      }
      const idle = now - pointer.t > 4000;
      for (const el of nodes) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > window.innerHeight + 100) continue;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const d = Number(el.dataset.d || 165);
        let cosT: number;
        if (idle) {
          // breathe on the master period, phase-offset by position
          const phase = (now / 7200) * Math.PI * 2 + (cx + cy) * 0.002;
          cosT = 0.86 + 0.12 * (0.5 + 0.5 * Math.sin(phase));
        } else {
          const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
          const prox = Math.max(0, 1 - dist / 540);
          cosT = 0.82 + 0.18 * prox;
        }
        const lambda = 2 * N * d * cosT;
        const [r, g, b] = wavelengthToRGB(lambda);
        el.style.setProperty("--f-r", `${r}`);
        el.style.setProperty("--f-g", `${g}`);
        el.style.setProperty("--f-b", `${b}`);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const el = t?.closest?.("[data-iridescent]") as HTMLElement | null;
      if (el) {
        el.classList.remove("fable-rippling");
        void el.offsetWidth;
        el.classList.add("fable-rippling");
      }
    };
    window.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
