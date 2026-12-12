import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

/*
 * Live, canvas-drawn screens: a glowing market chart, a wireframe GPS globe,
 * a synthwave horizon and ribbed glass over flowing figures. Each pauses when
 * off-screen and draws a single still frame for "reduce motion".
 */

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, dpr: number) => void;

function useCanvas(draw: Draw, fps = 30, maxDpr = 2) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    let dpr = 1;
    const fit = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      drawRef.current(ctx, cv.width, cv.height, reduce ? 4000 : performance.now(), dpr);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    if (reduce) return () => ro.disconnect();
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 1000 / fps) return;
      last = t;
      drawRef.current(ctx, cv.width, cv.height, t, dpr);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduce, fps, maxDpr]);
  return ref;
}

/* ═══ Market chart: knowledge (steady) vs behavior (volatile) ═══════════ */
function noise(x: number) {
  return Math.sin(x * 1.7) * 0.5 + Math.sin(x * 4.3 + 1.3) * 0.3 + Math.sin(x * 9.1 + 0.4) * 0.2 + Math.sin(x * 17.3 + 2.1) * 0.12;
}

export function LiveChart({ className = '' }: { className?: string }) {
  const ref = useCanvas((ctx, w, h, t, dpr) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#04050b';
    ctx.fillRect(0, 0, w, h);
    const pad = 18 * dpr;
    // Grid
    ctx.lineWidth = 1 * dpr;
    for (let i = 0; i <= 24; i++) {
      const major = i % 4 === 0;
      ctx.strokeStyle = major ? 'rgba(70,90,255,0.42)' : 'rgba(70,90,255,0.14)';
      const x = pad + ((w - pad * 2) * i) / 24;
      ctx.beginPath();
      ctx.moveTo(x, pad);
      ctx.lineTo(x, h - pad);
      ctx.stroke();
    }
    for (let i = 0; i <= 16; i++) {
      const major = i % 4 === 0;
      ctx.strokeStyle = major ? 'rgba(70,90,255,0.42)' : 'rgba(70,90,255,0.14)';
      const y = pad + ((h - pad * 2) * i) / 16;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(w - pad, y);
      ctx.stroke();
    }
    const scroll = t / 1400;
    const N = 160;
    const X = (i: number) => pad + ((w - pad * 2) * i) / (N - 1);
    const trend = (u: number) => 0.72 - 0.42 * (u / N) + Math.sin((u + scroll * 6) / 22) * 0.03;
    const Y = (v: number) => pad + (h - pad * 2) * v;
    // Knowledge: smooth, rising
    ctx.save();
    ctx.shadowColor = 'rgba(255,60,90,0.9)';
    ctx.shadowBlur = 10 * dpr;
    ctx.strokeStyle = '#ff3d5e';
    ctx.lineWidth = 1.6 * dpr;
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const y = Y(trend(i) - 0.02);
      if (i) ctx.lineTo(X(i), y);
      else ctx.moveTo(X(i), y);
    }
    ctx.stroke();
    ctx.restore();
    // Behavior: volatile around it
    const beh = (i: number) => trend(i) + noise(i / 6 + scroll) * 0.11;
    ctx.save();
    ctx.shadowColor = 'rgba(120,150,255,0.9)';
    ctx.shadowBlur = 8 * dpr;
    ctx.strokeStyle = 'rgba(70,100,255,0.95)';
    ctx.lineWidth = 1.4 * dpr;
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const y = Y(trend(i) + noise(i / 14 + scroll * 0.6) * 0.06);
      if (i) ctx.lineTo(X(i), y);
      else ctx.moveTo(X(i), y);
    }
    ctx.stroke();
    ctx.shadowColor = 'rgba(255,255,255,0.95)';
    ctx.strokeStyle = '#f4f6ff';
    ctx.lineWidth = 1.2 * dpr;
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const y = Y(beh(i));
      if (i) ctx.lineTo(X(i), y);
      else ctx.moveTo(X(i), y);
    }
    ctx.stroke();
    // Candles
    ctx.fillStyle = 'rgba(255,225,235,0.95)';
    ctx.shadowColor = 'rgba(255,200,220,0.9)';
    ctx.shadowBlur = 12 * dpr;
    for (let i = 8; i < N; i += 9) {
      const c = Y(beh(i));
      const r = (14 + Math.abs(noise(i * 0.7 + scroll * 2)) * 40) * dpr;
      ctx.fillRect(X(i) - 1.6 * dpr, c - r, 3.2 * dpr, r * 2);
    }
    ctx.restore();
  }, 30);
  return <canvas ref={ref} className={`h-full w-full ${className}`} role="img" aria-label="Chart: knowledge rises steadily while behavior swings around it" />;
}

/* ═══ Wireframe GPS globe ═══════════════════════════════════════════════ */
// Abstract network nodes (illustrative, not a map of specific cities).
const NODES: [number, number][] = Array.from({ length: 14 }, (_, i) => [((i * 47) % 110) - 50, (i * 137) % 360]);

export function WireGlobe({ className = '' }: { className?: string }) {
  const ref = useCanvas((ctx, w, h, t, dpr) => {
    ctx.clearRect(0, 0, w, h);
    const R = Math.min(w, h) * 0.42;
    const cx = w / 2;
    const cy = h / 2;
    const rot = t / 9000;
    const tilt = 0.38;
    const proj = (lat: number, lon: number) => {
      const la = (lat * Math.PI) / 180;
      const lo = (lon * Math.PI) / 180 + rot;
      const x = Math.cos(la) * Math.sin(lo);
      let y = Math.sin(la);
      let z = Math.cos(la) * Math.cos(lo);
      const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
      z = y * Math.sin(tilt) + z * Math.cos(tilt);
      y = y2;
      return { x: cx + x * R, y: cy - y * R, z };
    };
    // Halo
    const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.25);
    g.addColorStop(0, 'rgba(20,60,255,0.35)');
    g.addColorStop(0.75, 'rgba(10,30,140,0.25)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2);
    ctx.fill();
    const line = (pts: { x: number; y: number; z: number }[]) => {
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const front = a.z + b.z > 0;
        ctx.strokeStyle = front ? 'rgba(90,240,255,0.95)' : 'rgba(60,140,255,0.22)';
        ctx.lineWidth = (front ? 1.3 : 0.8) * dpr;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    };
    ctx.save();
    ctx.shadowColor = 'rgba(80,230,255,0.8)';
    ctx.shadowBlur = 6 * dpr;
    for (let lat = -75; lat <= 75; lat += 15) {
      const pts = [];
      for (let lon = 0; lon <= 360; lon += 6) pts.push(proj(lat, lon));
      line(pts);
    }
    for (let lon = 0; lon < 360; lon += 20) {
      const pts = [];
      for (let lat = -90; lat <= 90; lat += 6) pts.push(proj(lat, lon));
      line(pts);
    }
    // Links between nodes (great-circle approximation)
    ctx.strokeStyle = 'rgba(214,255,90,0.55)';
    ctx.lineWidth = 1 * dpr;
    for (let i = 1; i < NODES.length; i++) {
      const [a, b] = [NODES[0], NODES[i]];
      const pts = [];
      for (let k = 0; k <= 24; k++) {
        const u = k / 24;
        pts.push(proj(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u));
      }
      if (pts[12].z > 0) {
        ctx.beginPath();
        pts.forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.stroke();
      }
    }
    // Nodes
    NODES.forEach(([la, lo], i) => {
      const p = proj(la, lo);
      if (p.z < -0.05) return;
      const pulse = 1 + Math.sin(t / 400 + i) * 0.35;
      ctx.shadowColor = 'rgba(230,255,120,1)';
      ctx.shadowBlur = 14 * dpr;
      ctx.fillStyle = '#f3ffb0';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.2 * dpr * pulse * (0.6 + p.z * 0.4), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
    // Orbiting markers
    for (let i = 0; i < 5; i++) {
      const a = t / (2600 + i * 500) + (i * Math.PI * 2) / 5;
      const x = cx + Math.cos(a) * R * 1.12;
      const y = cy + Math.sin(a) * R * 0.38;
      ctx.fillStyle = 'rgba(200,255,255,0.85)';
      ctx.beginPath();
      ctx.moveTo(x, y - 5 * dpr);
      ctx.lineTo(x + 6 * dpr, y + 4 * dpr);
      ctx.lineTo(x - 6 * dpr, y + 4 * dpr);
      ctx.closePath();
      ctx.fill();
    }
  }, 30);
  return <canvas ref={ref} className={`h-full w-full ${className}`} role="img" aria-label="Rotating wireframe globe marking GCL's international network" />;
}

/* ═══ Synthwave horizon: striped sun over a moving sea ═════════════════ */
export function Horizon({ className = '' }: { className?: string }) {
  const stars = useRef<[number, number, number][]>([]);
  if (!stars.current.length) {
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    stars.current = Array.from({ length: 140 }, () => [r(), r() * 0.62, r()]);
  }
  const ref = useCanvas((ctx, w, h, t, dpr) => {
    ctx.clearRect(0, 0, w, h);
    const horizon = h * 0.62;
    // Sky
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, '#06030d');
    sky.addColorStop(1, '#2a0624');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizon);
    // Stars
    for (const [x, y, k] of stars.current) {
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t / 900 + k * 20));
      ctx.fillStyle = `rgba(255,220,255,${0.25 + tw * 0.6})`;
      const sz = (k > 0.92 ? 2.2 : 1.1) * dpr;
      ctx.fillRect(x * w, y * h, sz, sz);
    }
    // Sun with sliding bands
    const R = Math.min(w * 0.22, h * 0.5);
    const sx = w * 0.5;
    const sy = horizon - R * 0.35;
    const drawSun = () => {
      const g = ctx.createLinearGradient(0, sy - R, 0, sy + R);
      g.addColorStop(0, '#ff7ad9');
      g.addColorStop(0.55, '#ff2e88');
      g.addColorStop(1, '#ff1a4d');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'destination-out';
      const shift = ((t / 60) % 28) * dpr;
      for (let k = 0; k < 9; k++) {
        const y = sy - R * 0.1 + k * 28 * dpr + shift;
        const thick = (2 + k * 1.6) * dpr;
        ctx.fillRect(sx - R, y, R * 2, thick);
      }
      ctx.globalCompositeOperation = 'source-over';
    };
    ctx.save();
    ctx.shadowColor = 'rgba(255,40,150,0.9)';
    ctx.shadowBlur = 60 * dpr;
    ctx.beginPath();
    ctx.rect(0, 0, w, horizon);
    ctx.clip();
    drawSun();
    ctx.restore();
    // Mountains
    ctx.fillStyle = '#12030f';
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    const peaks = [0, 0.08, 0.16, 0.24, 0.31, 0.39, 0.47, 0.56, 0.64, 0.73, 0.81, 0.9, 1];
    peaks.forEach((p, i) => ctx.lineTo(p * w, horizon - (i % 2 ? 0.06 : 0.02) * h * (1 + Math.sin(i * 3) * 0.5)));
    ctx.lineTo(w, horizon);
    ctx.fill();
    // Sea
    const sea = ctx.createLinearGradient(0, horizon, 0, h);
    sea.addColorStop(0, '#1a0418');
    sea.addColorStop(1, '#050607');
    ctx.fillStyle = sea;
    ctx.fillRect(0, horizon, w, h - horizon);
    // Reflection: rippling scan-lines of the sun colour
    for (let y = horizon + 2 * dpr; y < h; y += 3 * dpr) {
      const d = (y - horizon) / (h - horizon);
      const half = R * (1 - d * 0.6) * (0.75 + 0.25 * Math.sin(y / (9 * dpr) - t / 260));
      const off = Math.sin(y / (14 * dpr) + t / 420) * 10 * dpr * (0.3 + d);
      const a = (1 - d) * 0.85 * (0.55 + 0.45 * Math.sin(y / (5 * dpr) + t / 180));
      ctx.fillStyle = `rgba(255,${(40 + d * 30) | 0},${(120 - d * 60) | 0},${a.toFixed(3)})`;
      ctx.fillRect(sx - half + off, y, half * 2, 1.6 * dpr);
    }
    // Neon horizon line
    ctx.fillStyle = 'rgba(255,60,170,0.85)';
    ctx.fillRect(0, horizon - 1 * dpr, w, 2 * dpr);
  }, 30, 1.5);
  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden="true" />;
}

/* ═══ Ribbed glass tube over flowing figures ═══════════════════════════ */
const GLYPHS = '0123456789$%€¥£+-×÷=<>ΣΔπ∞≈∴ABCDEFxyz/\\|[]{}#@&';

export function GlassGlyphs({ className = '' }: { className?: string }) {
  const layer = useRef<HTMLCanvasElement | null>(null);
  const ref = useCanvas((ctx, w, h, t, dpr) => {
    if (!layer.current) layer.current = document.createElement('canvas');
    const G = layer.current;
    if (G.width !== w || G.height !== h) {
      G.width = w;
      G.height = h;
    }
    const g = G.getContext('2d');
    if (!g) return;
    // Background
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0b0f7a');
    bg.addColorStop(0.5, '#2a22d6');
    bg.addColorStop(1, '#090a3e');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    // Flowing rows of figures
    const fs = 18 * dpr;
    g.font = `600 ${fs}px "JetBrains Mono Variable", monospace`;
    g.textBaseline = 'top';
    const rows = Math.ceil(h / (fs * 1.25)) + 1;
    for (let r = 0; r < rows; r++) {
      const speed = 18 + ((r * 37) % 23);
      const off = ((t / 1000) * speed * dpr) % (fs * 0.62);
      const y = r * fs * 1.25 + Math.sin(r * 0.7 + t / 1800) * 6 * dpr;
      const cols = Math.ceil(w / (fs * 0.62)) + 2;
      for (let c = 0; c < cols; c++) {
        let hsh = Math.imul(r * 7919 + c * 104729 + Math.floor(((t / 1000) * speed) / (9 + (c % 5))) * 31337, 2654435761);
        hsh ^= hsh >>> 15;
        const ch = GLYPHS[Math.abs(hsh) % GLYPHS.length];
        const hot = (r * 7 + c * 3) % 53 === 0;
        g.fillStyle = hot ? '#ff4fd8' : (r + c) % 9 === 0 ? 'rgba(160,255,230,0.95)' : 'rgba(230,236,255,0.88)';
        g.fillText(ch, c * fs * 0.62 - off, y);
      }
    }
    ctx.drawImage(G, 0, 0);
    // The glass tube: refract strips of the layer toward the axis.
    const ang = -0.42;
    const Rt = Math.min(h * 0.24, 120 * dpr);
    const L = Math.hypot(w, h);
    ctx.save();
    ctx.translate(w * 0.5, h * 0.55);
    ctx.rotate(ang);
    const step = Math.max(2, Math.round(2 * dpr));
    for (let d = -Rt; d < Rt; d += step) {
      const u = d / Rt;
      const src = Math.sin((u * Math.PI) / 2) * Rt * 0.55;
      ctx.save();
      ctx.beginPath();
      ctx.rect(-L / 2, d, L, step + 0.5);
      ctx.clip();
      ctx.translate(0, d - src);
      ctx.rotate(-ang);
      ctx.translate(-w * 0.5, -h * 0.55);
      ctx.drawImage(G, 0, 0);
      ctx.restore();
    }
    // Ribs, specular streaks and an iridescent edge
    for (let d = -Rt; d < Rt; d += 5 * dpr) {
      ctx.fillStyle = `rgba(255,255,255,${(0.05 + 0.08 * Math.abs(Math.sin(d))).toFixed(3)})`;
      ctx.fillRect(-L / 2, d, L, 1 * dpr);
    }
    const shine = ctx.createLinearGradient(0, -Rt, 0, Rt);
    shine.addColorStop(0, 'rgba(255,255,255,0.55)');
    shine.addColorStop(0.12, 'rgba(255,255,255,0.05)');
    shine.addColorStop(0.42, 'rgba(255,255,255,0.32)');
    shine.addColorStop(0.5, 'rgba(255,255,255,0.05)');
    shine.addColorStop(0.86, 'rgba(160,200,255,0.12)');
    shine.addColorStop(1, 'rgba(255,170,240,0.5)');
    ctx.fillStyle = shine;
    ctx.fillRect(-L / 2, -Rt, L, Rt * 2);
    ctx.fillStyle = 'rgba(0,0,30,0.45)';
    ctx.fillRect(-L / 2, Rt, L, 10 * dpr);
    ctx.restore();
  }, 24, 1.25);
  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
