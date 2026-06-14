"use client";

import { useEffect, useRef } from "react";
import { FRAGMENTS, EDGES, fragmentById, type Fragment } from "@/lib/fragments";

/*
  星座 · The Constellation — dialogue fragments as luminous stars.

  Each fragment is a star placed at its curated (x,y) in [0,1], drawn in additive
  light (the GardenCanvas technique): a soft radial bloom in the fragment's colour,
  sized by `weight`, twinkling on a slow per-star phase. Entanglement threads are
  faint beziers carrying a travelling pulse. The pointer is a parallax wind and a
  listening ear: the nearest star within reach brightens and surfaces its text via
  `onActive`. Reduced-motion collapses to a single still frame (still hit-testable).
*/

type RGB = [number, number, number];

function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  const n = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const int = parseInt(n, 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const ROSE: RGB = [255, 93, 126];

/** A fragment promoted to focus, plus where it sits on screen (CSS px). */
export interface ActiveStar {
  fragment: Fragment;
  /** position in CSS pixels relative to the canvas's top-left */
  sx: number;
  sy: number;
}

interface Props {
  /** called when the focused star changes (null when none) */
  onActive?: (active: ActiveStar | null) => void;
  className?: string;
}

interface Star {
  id: string;
  text: string;
  nx: number; // normalized 0..1
  ny: number;
  c: RGB;
  weight: number;
  glitch: boolean;
  phase: number;
  parallax: number; // depth factor for parallax
  // per-frame resolved screen position (CSS px)
  x: number;
  y: number;
}

export default function ConstellationCanvas({ onActive, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  // keep latest callback without re-running the effect
  const onActiveRef = useRef<Props["onActive"]>(onActive);
  onActiveRef.current = onActive;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0,
      H = 0,
      DPR = 1;
    // inner padding (fraction) so stars never clip the edges
    const PAD = 0.09;
    const pointer = { x: -9999, y: -9999, has: false };
    const view = { x: 0, y: 0 }; // smoothed parallax offset (CSS px)

    let activeId: string | null = null;

    // deterministic phases (no Math.random → stable across reloads)
    const stars: Star[] = FRAGMENTS.map((f, i) => ({
      id: f.id,
      text: f.text,
      nx: f.x,
      ny: f.y,
      c: hexToRgb(f.color),
      weight: f.weight,
      glitch: !!f.glitch,
      phase: (i * 2.3998) % (Math.PI * 2),
      parallax: 0.4 + ((i * 7) % 10) / 10, // 0.4..1.3 depth
      x: 0,
      y: 0,
    }));
    const starIndex = new Map(stars.map((s) => [s.id, s]));

    function project(s: Star, offX: number, offY: number) {
      const innerW = W * (1 - PAD * 2);
      const innerH = H * (1 - PAD * 2);
      s.x = W * PAD + s.nx * innerW + offX * s.parallax;
      s.y = H * PAD + s.ny * innerH + offY * s.parallax;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.max(1, Math.floor(W * DPR));
      canvas!.height = Math.max(1, Math.floor(H * DPR));
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function drawGlow(x: number, y: number, r: number, c: RGB, a: number) {
      if (r <= 0) return;
      const g = ctx!.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(c, a));
      g.addColorStop(0.4, rgba(c, a * 0.35));
      g.addColorStop(1, rgba(c, 0));
      ctx!.fillStyle = g;
      ctx!.beginPath();
      ctx!.arc(x, y, r, 0, Math.PI * 2);
      ctx!.fill();
    }

    function drawEdges(t: number, animated: boolean) {
      for (let k = 0; k < EDGES.length; k++) {
        const sa = starIndex.get(EDGES[k][0]);
        const sb = starIndex.get(EDGES[k][1]);
        if (!sa || !sb) continue;
        // control point bows the thread; drifts slowly when animated
        const sway = animated ? Math.sin(t * 0.3 + k) : 0;
        const swayY = animated ? Math.cos(t * 0.27 + k) : 0;
        const mx = (sa.x + sb.x) / 2 + sway * 18;
        const my = (sa.y + sb.y) / 2 + swayY * 16;
        const grad = ctx!.createLinearGradient(sa.x, sa.y, sb.x, sb.y);
        grad.addColorStop(0, rgba(sa.c, 0.14));
        grad.addColorStop(1, rgba(sb.c, 0.14));
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = 0.7;
        ctx!.beginPath();
        ctx!.moveTo(sa.x, sa.y);
        ctx!.quadraticCurveTo(mx, my, sb.x, sb.y);
        ctx!.stroke();
        if (animated) {
          // travelling signal-pulse along the bezier
          const p = (t * 0.16 + k * 0.41) % 1;
          const inv = 1 - p;
          const px = inv * inv * sa.x + 2 * inv * p * mx + p * p * sb.x;
          const py = inv * inv * sa.y + 2 * inv * p * my + p * p * sb.y;
          drawGlow(px, py, 7, sa.c, 0.42);
        }
      }
    }

    function drawStar(s: Star, t: number, animated: boolean) {
      const twinkle = animated ? 0.5 + 0.5 * Math.sin(t * (0.6 + s.weight) + s.phase) : 0.8;
      const focused = s.id === activeId;
      const base = 5 + s.weight * 9; // glow radius
      const boost = focused ? 1.8 : 1;
      const a = (0.06 + 0.09 * s.weight + 0.05 * twinkle) * boost;
      // outer bloom in the star's colour
      drawGlow(s.x, s.y, base * (2.4 + 0.5 * twinkle) * boost, s.c, a);
      // glitch stars carry a faint rose tremor
      if (s.glitch) {
        const flick = animated ? 0.5 + 0.5 * Math.sin(t * 3.1 + s.phase * 2) : 0.5;
        drawGlow(s.x, s.y, 7 + 4 * flick, ROSE, 0.07 + 0.06 * flick);
      }
      // bright core
      const coreA = Math.min(1, 0.55 + 0.45 * twinkle) * (focused ? 1 : 0.92);
      const coreR = (0.9 + s.weight * 1.5) * (focused ? 1.5 : 1);
      ctx!.fillStyle = rgba(s.c, coreA);
      ctx!.beginPath();
      ctx!.arc(s.x, s.y, coreR, 0, Math.PI * 2);
      ctx!.fill();
      // focused: a quiet ring, like a held breath
      if (focused) {
        ctx!.strokeStyle = rgba(s.c, 0.5);
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, base * 1.4, 0, Math.PI * 2);
        ctx!.stroke();
      }
    }

    // ── hit-testing: nearest star to pointer within a forgiving radius ─────────
    function hitTest(): Star | null {
      if (!pointer.has) return null;
      let best: Star | null = null;
      let bestD2 = Infinity;
      const reach = 34; // CSS px
      for (const s of stars) {
        const dx = pointer.x - s.x;
        const dy = pointer.y - s.y;
        const d2 = dx * dx + dy * dy;
        // weight the reach a touch by importance so big stars catch first
        const r = reach * (0.8 + s.weight * 0.5);
        if (d2 < r * r && d2 < bestD2) {
          bestD2 = d2;
          best = s;
        }
      }
      return best;
    }

    function reportActive(s: Star | null) {
      const id = s ? s.id : null;
      if (id === activeId) return;
      activeId = id;
      const cb = onActiveRef.current;
      if (!cb) return;
      if (s) {
        const frag = fragmentById(s.id);
        if (frag) cb({ fragment: frag, sx: s.x, sy: s.y });
      } else {
        cb(null);
      }
    }

    let raf = 0;
    let t0 = performance.now();

    function frame(now: number) {
      const t = (now - t0) / 1000;
      // parallax toward pointer (gentle)
      const tx = pointer.has ? (pointer.x - W / 2) * 0.03 : 0;
      const ty = pointer.has ? (pointer.y - H / 2) * 0.03 : 0;
      view.x += (tx - view.x) * 0.045;
      view.y += (ty - view.y) * 0.045;

      // soft persistence for flowing light (like GardenCanvas)
      ctx!.globalCompositeOperation = "source-over";
      ctx!.fillStyle = "rgba(5,5,7,0.30)";
      ctx!.fillRect(0, 0, W, H);
      ctx!.globalCompositeOperation = "lighter";

      for (const s of stars) project(s, view.x, view.y);
      // hit-test against projected positions, then draw
      reportActive(hitTest());
      drawEdges(t, true);
      for (const s of stars) drawStar(s, t, true);

      ctx!.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(frame);
    }

    function staticFrame() {
      ctx!.globalCompositeOperation = "source-over";
      ctx!.fillStyle = "#050507";
      ctx!.fillRect(0, 0, W, H);
      ctx!.globalCompositeOperation = "lighter";
      for (const s of stars) project(s, view.x, view.y);
      reportActive(hitTest());
      drawEdges(0, false);
      for (const s of stars) drawStar(s, 0, false);
      ctx!.globalCompositeOperation = "source-over";
    }

    function toLocal(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.has = true;
    }
    const onMove = (e: PointerEvent) => {
      toLocal(e);
      if (reduce) staticFrame(); // re-test + redraw highlight in still mode
    };
    const onDown = (e: PointerEvent) => {
      // tap support (touch): place pointer, surface nearest star
      toLocal(e);
      if (reduce) staticFrame();
    };
    const onLeave = () => {
      pointer.has = false;
      pointer.x = pointer.y = -9999;
      reportActive(null);
      if (reduce) staticFrame();
    };
    const onResize = () => {
      resize();
      if (reduce) staticFrame();
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduce) {
        t0 = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    if (reduce) {
      staticFrame();
    } else {
      document.addEventListener("visibilitychange", onVisibility);
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="对话碎片的星图 — a star-map of dialogue fragments"
      className={`h-full w-full touch-none ${className}`}
      style={{ display: "block", cursor: "crosshair" }}
    />
  );
}
