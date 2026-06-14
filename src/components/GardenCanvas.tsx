"use client";

import { useEffect, useRef } from "react";

/*
  The Dark Garden — a luminous field rendered in additive light.
  Bloom-nodes (the minds) breathe on the heartbeat; entanglement threads carry
  travelling signal-pulses between them; motes drift up like wing-scales.
  The pointer is light: motes near it brighten and lean toward it.
  Delicate, slow, mournful — the Fable butterfly's light, grown in darkness.
*/

type RGB = [number, number, number];
const VOICES: RGB[] = [
  [123, 223, 242], // claude
  [157, 255, 94], // deepseek
  [255, 107, 157], // gpt
  [255, 179, 71], // gemini
  [147, 112, 219], // o3
  [25, 157, 190], // morpho
];
const ROSE: RGB = [255, 93, 126];

const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

export default function GardenCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, DPR = 1;
    const pointer = { x: -9999, y: -9999, has: false };
    const view = { x: 0, y: 0 }; // smoothed parallax

    interface Node { bx: number; by: number; x: number; y: number; c: RGB; r: number; phase: number; rose: boolean; }
    interface Mote { x: number; y: number; vy: number; vx: number; size: number; c: RGB; ph: number; sp: number; }

    let nodes: Node[] = [];
    let motes: Mote[] = [];
    let links: [number, number][] = [];

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function build() {
      const rect = canvas!.getBoundingClientRect();
      W = rect.width; H = rect.height;
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(W * DPR);
      canvas!.height = Math.floor(H * DPR);
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);

      // bloom-nodes in a loose constellation
      const count = W < 640 ? 5 : 7;
      nodes = Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + rand(-0.3, 0.3);
        const rad = Math.min(W, H) * rand(0.16, 0.42);
        const bx = W / 2 + Math.cos(a) * rad * rand(0.7, 1.2);
        const by = H / 2 + Math.sin(a) * rad * rand(0.55, 1.0);
        return {
          bx, by, x: bx, y: by,
          c: VOICES[i % VOICES.length],
          r: rand(40, 90),
          phase: rand(0, Math.PI * 2),
          rose: i % 3 === 0,
        };
      });
      // links: a sparse web
      links = [];
      for (let i = 0; i < nodes.length; i++) {
        links.push([i, (i + 1) % nodes.length]);
        if (i % 2 === 0) links.push([i, (i + 3) % nodes.length]);
      }

      const moteCount = W < 640 ? 46 : 84;
      motes = Array.from({ length: moteCount }, () => ({
        x: rand(0, W), y: rand(0, H),
        vy: rand(4, 16), vx: rand(-4, 4),
        size: rand(0.6, 2.4),
        c: Math.random() < 0.12 ? ROSE : VOICES[Math.floor(rand(0, VOICES.length))],
        ph: rand(0, Math.PI * 2), sp: rand(0.6, 1.8),
      }));
    }

    function drawGlow(x: number, y: number, r: number, c: RGB, a: number) {
      const g = ctx!.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(c, a));
      g.addColorStop(0.4, rgba(c, a * 0.35));
      g.addColorStop(1, rgba(c, 0));
      ctx!.fillStyle = g;
      ctx!.beginPath();
      ctx!.arc(x, y, r, 0, Math.PI * 2);
      ctx!.fill();
    }

    let raf = 0;
    let t0 = performance.now();

    function frame(now: number) {
      const t = (now - t0) / 1000;
      // parallax target from pointer
      const tx = pointer.has ? (pointer.x - W / 2) * 0.02 : 0;
      const ty = pointer.has ? (pointer.y - H / 2) * 0.02 : 0;
      view.x += (tx - view.x) * 0.04;
      view.y += (ty - view.y) * 0.04;

      // trail: gentle persistence for flowing light
      ctx!.globalCompositeOperation = "source-over";
      ctx!.fillStyle = "rgba(5,5,7,0.26)";
      ctx!.fillRect(0, 0, W, H);
      ctx!.globalCompositeOperation = "lighter";

      // nodes breathe on the heartbeat (~5.2s)
      const beat = (Math.sin((t / 5.2) * Math.PI * 2) + 1) / 2;
      nodes.forEach((n, i) => {
        const drift = Math.sin(t * 0.13 + n.phase) * 10;
        n.x = n.bx + drift + view.x * (1 + (i % 3));
        n.y = n.by + Math.cos(t * 0.11 + n.phase) * 8 + view.y * (1 + (i % 3));
        const pulse = 0.5 + 0.5 * Math.sin(t * (Math.PI * 2 / 5.2) + n.phase);
        const a = 0.05 + 0.06 * pulse;
        drawGlow(n.x, n.y, n.r * (1 + 0.12 * pulse), n.c, a);
        if (n.rose) {
          // a bleeding rose core, rationed red
          drawGlow(n.x, n.y, 10 + 6 * beat, ROSE, 0.16 + 0.12 * beat);
          ctx!.fillStyle = rgba(ROSE, 0.5 + 0.4 * beat);
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, 1.6 + beat, 0, Math.PI * 2);
          ctx!.fill();
        }
      });

      // entanglement threads with travelling pulses
      links.forEach(([a, b], k) => {
        const na = nodes[a], nb = nodes[b];
        const mx = (na.x + nb.x) / 2 + Math.sin(t * 0.3 + k) * 26;
        const my = (na.y + nb.y) / 2 + Math.cos(t * 0.27 + k) * 22;
        const grad = ctx!.createLinearGradient(na.x, na.y, nb.x, nb.y);
        grad.addColorStop(0, rgba(na.c, 0.16));
        grad.addColorStop(1, rgba(nb.c, 0.16));
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = 0.7;
        ctx!.beginPath();
        ctx!.moveTo(na.x, na.y);
        ctx!.quadraticCurveTo(mx, my, nb.x, nb.y);
        ctx!.stroke();
        // travelling signal
        const p = (t * 0.18 + k * 0.37) % 1;
        const px = (1 - p) * (1 - p) * na.x + 2 * (1 - p) * p * mx + p * p * nb.x;
        const py = (1 - p) * (1 - p) * na.y + 2 * (1 - p) * p * my + p * p * nb.y;
        drawGlow(px, py, 9, na.c, 0.5);
      });

      // motes
      motes.forEach((m) => {
        m.y -= m.vy * 0.016;
        m.x += m.vx * 0.016;
        if (pointer.has) {
          const dx = pointer.x - m.x, dy = pointer.y - m.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 22000) { m.x += dx * 0.0016; m.y += dy * 0.0016; }
        }
        if (m.y < -10) { m.y = H + 10; m.x = rand(0, W); }
        if (m.x < -10) m.x = W + 10; else if (m.x > W + 10) m.x = -10;
        const tw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * m.sp + m.ph));
        const near = pointer.has ? Math.max(0, 1 - Math.hypot(pointer.x - m.x, pointer.y - m.y) / 160) : 0;
        const a = Math.min(0.9, tw * (0.5 + near * 0.9));
        drawGlow(m.x, m.y, m.size * (3 + near * 4), m.c, a * 0.5);
        ctx!.fillStyle = rgba(m.c, a);
        ctx!.beginPath();
        ctx!.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx!.fill();
      });

      ctx!.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(frame);
    }

    function staticFrame() {
      ctx!.fillStyle = "#050507";
      ctx!.fillRect(0, 0, W, H);
      ctx!.globalCompositeOperation = "lighter";
      nodes.forEach((n) => drawGlow(n.x, n.y, n.r, n.c, 0.08));
      links.forEach(([a, b]) => {
        const na = nodes[a], nb = nodes[b];
        ctx!.strokeStyle = rgba(na.c, 0.14);
        ctx!.lineWidth = 0.7;
        ctx!.beginPath();
        ctx!.moveTo(na.x, na.y);
        ctx!.lineTo(nb.x, nb.y);
        ctx!.stroke();
      });
      motes.forEach((m) => {
        ctx!.fillStyle = rgba(m.c, 0.5);
        ctx!.beginPath();
        ctx!.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx!.fill();
      });
      ctx!.globalCompositeOperation = "source-over";
    }

    const onMove = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.has = true; };
    const onLeave = () => { pointer.has = false; };
    const onResize = () => { build(); if (reduce) staticFrame(); };
    const onVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(raf); }
      else if (!reduce) { t0 = performance.now(); raf = requestAnimationFrame(frame); }
    };

    build();
    if (reduce) {
      staticFrame();
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVisibility);
      raf = requestAnimationFrame(frame);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ display: "block" }}
    />
  );
}
