import { useEffect, useRef } from 'react';

function readBrandRgb() {
  const fallback = [13, 148, 136];
  if (typeof window === 'undefined') return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--brand-600')
    .trim();
  const parts = raw.split(/\s+/).map(Number);
  return parts.length === 3 && parts.every((n) => Number.isFinite(n)) ? parts : fallback;
}

function readBrandLightRgb() {
  const fallback = [45, 212, 191];
  if (typeof window === 'undefined') return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--brand-400')
    .trim();
  const parts = raw.split(/\s+/).map(Number);
  return parts.length === 3 && parts.every((n) => Number.isFinite(n)) ? parts : fallback;
}

function isDarkMode() {
  return (
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );
}

const IT_TOKENS = [
  '</>',
  'VLAN',
  'TCP/IP',
  '200 OK',
  '{ }',
  'LAN',
  'ERP',
  'API',
  '0x1F',
  'DNS',
  'SSH',
  'SQL',
  'HTTP/2',
  'PING',
];

// Build a clean 3D IT network topology sphere with live packet routes
function createNetworkScene() {
  const nodes = [];

  // Fibonacci sphere for balanced, modern 3D network globe
  const count = 30;
  const radius = 215;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    nodes.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius * 0.9,
      z: Math.sin(theta) * r * radius,
      size: i % 5 === 0 ? 3.4 : i % 3 === 0 ? 2.6 : 1.9,
      isHub: i % 5 === 0,
      phase: i * 0.65,
    });
  }

  // Outer satellite nodes (representing remote sites / cloud / endpoints)
  const satellites = 8;
  for (let i = 0; i < satellites; i += 1) {
    const angle = (i / satellites) * Math.PI * 2 + 0.35;
    const dist = 325 + (i % 2) * 55;
    nodes.push({
      x: Math.cos(angle) * dist,
      y: Math.sin(i * 1.9) * 145,
      z: Math.sin(angle) * dist,
      size: 2.8,
      isHub: true,
      phase: i * 1.2,
    });
  }

  // Connect nearby nodes into a crisp mesh topology
  const edges = [];
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      const dist = Math.hypot(dx, dy, dz);
      const maxDist = nodes[i].isHub && nodes[j].isHub ? 225 : 152;
      if (dist < maxDist) {
        edges.push([i, j, 1 - dist / maxDist]);
      }
    }
  }

  // Animated data packets traveling along selected network routes
  const packets = Array.from({ length: 14 }, (_, i) => ({
    edgeIndex: (i * 5) % Math.max(edges.length, 1),
    progress: (i * 0.17) % 1,
    speed: 0.22 + (i % 4) * 0.09,
    reverse: i % 2 === 1,
  }));

  // Floating subtle IT telemetry labels in 3D space
  const glyphs = IT_TOKENS.map((text, i) => {
    const angle = (i / IT_TOKENS.length) * Math.PI * 2;
    const dist = 290 + (i % 3) * 95;
    return {
      text,
      x: Math.cos(angle) * dist,
      y: (((i * 73) % 340) - 170) * 1.05,
      z: Math.sin(angle) * dist,
      phase: i * 0.85,
    };
  });

  // Concentric orbital signal rings
  const ringPoints = (r, segments = 64, tilt = 0) =>
    Array.from({ length: segments + 1 }, (_, i) => {
      const a = (i / segments) * Math.PI * 2;
      return {
        x: Math.cos(a) * r,
        y: Math.sin(a) * Math.sin(tilt) * r,
        z: Math.sin(a) * Math.cos(tilt) * r,
      };
    });

  const rings = [
    ringPoints(275, 72, 0.35),
    ringPoints(345, 80, -0.45),
  ];

  return { nodes, edges, packets, glyphs, rings };
}

export default function Ambient3DBackground({ mode = 'hero' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = createNetworkScene();
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event) => {
      pointer.targetX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.targetY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const project = (x, y, z, rotY, rotX, cx, cy, fov) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const depth = fov + z2;
      const scale = depth > 110 ? fov / depth : 0.01;
      return {
        sx: cx + x1 * scale,
        sy: cy + y2 * scale,
        scale,
        depth: z2,
      };
    };

    const renderFrame = (now) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      const dark = isDarkMode();
      const [r, g, b] = dark ? readBrandLightRgb() : readBrandRgb();

      ctx.clearRect(0, 0, width, height);

      const isWide = width >= 1024;
      const cx = mode === 'hero' && isWide ? width * 0.72 : width * 0.52;
      const cy = mode === 'hero' ? height * 0.46 : height * 0.5;
      const fov = 720;

      // 1. Crisp 3D perspective server/network floor grid
      const gridAlpha = dark ? 0.16 : 0.13;
      const gridY = 230;
      const gridTilt = 0.42 + pointer.y * 0.03;
      const gridSpin = elapsed * 0.016 + pointer.x * 0.04;
      const gridSpan = 760;
      const step = 76;

      ctx.save();
      ctx.lineWidth = 1;
      for (let i = -gridSpan; i <= gridSpan; i += step) {
        const fade = Math.max(0, 1 - Math.abs(i) / (gridSpan + 80));
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(gridAlpha * fade).toFixed(3)})`;

        const a1 = project(i, gridY, -gridSpan, gridSpin, gridTilt, width * 0.55, cy + 40, fov);
        const a2 = project(i, gridY, gridSpan, gridSpin, gridTilt, width * 0.55, cy + 40, fov);
        ctx.beginPath();
        ctx.moveTo(a1.sx, a1.sy);
        ctx.lineTo(a2.sx, a2.sy);
        ctx.stroke();

        const b1 = project(-gridSpan, gridY, i, gridSpin, gridTilt, width * 0.55, cy + 40, fov);
        const b2 = project(gridSpan, gridY, i, gridSpin, gridTilt, width * 0.55, cy + 40, fov);
        ctx.beginPath();
        ctx.moveTo(b1.sx, b1.sy);
        ctx.lineTo(b2.sx, b2.sy);
        ctx.stroke();
      }
      ctx.restore();

      const rotY = elapsed * 0.11 + pointer.x * 0.25;
      const rotX = 0.24 + Math.sin(elapsed * 0.22) * 0.08 + pointer.y * 0.12;

      // 2. Orbital signal rings (satellite / wireless coverage aesthetic)
      ctx.save();
      scene.rings.forEach((ring, rIdx) => {
        ctx.setLineDash(rIdx === 0 ? [4, 7] : [2, 10]);
        ctx.lineWidth = rIdx === 0 ? 1.1 : 0.9;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(dark ? 0.22 : 0.17).toFixed(3)})`;
        ctx.beginPath();
        ring.forEach((pt, idx) => {
          const p = project(
            pt.x,
            pt.y,
            pt.z,
            rotY * (rIdx === 0 ? 0.7 : -0.5),
            rotX + (rIdx === 0 ? 0.2 : -0.25),
            cx,
            cy,
            fov
          );
          if (idx === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        });
        ctx.closePath();
        ctx.stroke();
      });
      ctx.restore();

      // 3. Project 3D topology nodes
      const projected = scene.nodes.map((n) => {
        const floatY = n.y + Math.sin(elapsed * 0.8 + n.phase) * 7;
        return {
          ...project(n.x, floatY, n.z, rotY, rotX, cx, cy, fov),
          size: n.size,
          isHub: n.isHub,
        };
      });

      // 4. Draw network mesh edges
      const edgeBase = dark ? 0.28 : 0.22;
      ctx.lineWidth = 1;
      for (let i = 0; i < scene.edges.length; i += 1) {
        const [a, bIdx, strength] = scene.edges[i];
        const p1 = projected[a];
        const p2 = projected[bIdx];
        const depthFade = Math.max(0.2, Math.min(1, ((p1.scale + p2.scale) * 0.5 - 0.55) * 1.15));
        const alpha = edgeBase * strength * depthFade;
        if (alpha < 0.02) continue;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }

      // 5. Animated data packets racing across network edges
      if (scene.edges.length > 0) {
        scene.packets.forEach((pkt) => {
          const [a, bIdx] = scene.edges[pkt.edgeIndex % scene.edges.length];
          const p1 = projected[pkt.reverse ? bIdx : a];
          const p2 = projected[pkt.reverse ? a : bIdx];
          const t = prefersReducedMotion ? 0.5 : (pkt.progress + elapsed * pkt.speed) % 1;
          const x = p1.sx + (p2.sx - p1.sx) * t;
          const y = p1.sy + (p2.sy - p1.sy) * t;

          // Trailing comet tail
          const tTail = Math.max(0, t - 0.16);
          const tx = p1.sx + (p2.sx - p1.sx) * tTail;
          const ty = p1.sy + (p2.sy - p1.sy) * tTail;

          const grad = ctx.createLinearGradient(tx, ty, x, y);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${(dark ? 0.85 : 0.72).toFixed(2)})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(dark ? 0.95 : 0.85).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y, 2.3, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 6. Draw nodes (hubs get double pulsing ring)
      projected.forEach((p, idx) => {
        const radius = Math.max(1.2, p.size * p.scale);
        const alpha = Math.max(0.2, Math.min(dark ? 0.88 : 0.68, (p.scale - 0.45) * 0.95));

        if (p.isHub) {
          const pulse = prefersReducedMotion
            ? 1
            : 1 + Math.sin(elapsed * 2 + idx) * 0.28;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.35).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, radius * 2.5 * pulse, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.22).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius * 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 7. Subtle floating IT/network monospace glyphs for unmistakable identity
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      scene.glyphs.forEach((gl) => {
        const gy = gl.y + Math.sin(elapsed * 0.55 + gl.phase) * 10;
        const p = project(gl.x, gy, gl.z, rotY * 0.55, rotX * 0.65, cx, cy, fov);
        if (p.sx < -40 || p.sx > width + 40 || p.sy < -20 || p.sy > height + 20) return;
        const fontSize = Math.round(Math.max(9, Math.min(13, 11 * p.scale)));
        const alpha = Math.max(0.06, Math.min(dark ? 0.26 : 0.2, (p.scale - 0.45) * 0.28));
        ctx.font = `600 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fillText(gl.text, p.sx, p.sy);
      });
      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft tech-blue / brand volumetric lighting */}
      <div className="animate-float-slow absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-brand-400/20 blur-[95px] dark:bg-brand-500/20" />
      <div className="animate-float-slower absolute -left-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-cyan-300/20 blur-[90px] dark:bg-sky-500/12" />
      {/* Subtle 3D geometric frames for modern depth */}
      <div className="animate-orbit-slow absolute right-[6%] top-[12%] hidden h-56 w-56 rounded-[2rem] border border-brand-500/20 bg-gradient-to-br from-white/40 via-brand-100/10 to-transparent shadow-inner backdrop-blur-[1px] dark:border-brand-400/15 dark:from-brand-400/10 lg:block" />
      <div className="animate-float-slower absolute left-[4%] top-[18%] hidden h-28 w-28 rotate-12 rounded-2xl border border-brand-500/15 bg-gradient-to-br from-brand-500/5 to-transparent dark:border-brand-400/10 xl:block" />
      {/* Crisp fade mask so text on left stays ultra readable */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_right,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.88)_45%,rgba(0,0,0,1)_100%)]"
      />
    </div>
  );
}

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Glow lembut: sangat tipis di light mode, lebih hidup di dark mode */}
      <div className="animate-float-slow absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-brand-400/10 blur-[110px] dark:bg-brand-500/20" />
      <div className="animate-float-slower absolute -left-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-slate-200/50 blur-[100px] dark:bg-sky-500/12" />

      {/* Frame geometris: disembunyikan di light mode agar editorial tetap bersih */}
      <div className="animate-orbit-slow absolute right-[6%] top-[12%] hidden h-56 w-56 rounded-[2rem] border border-brand-400/15 bg-brand-400/10 backdrop-blur-[1px] dark:lg:block" />

      {/* Mask lebih kuat di kiri agar teks hero tidak tertabrak node/label 3D */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-55 dark:opacity-100 [mask-image:linear-gradient(to_right,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.9)_100%)]"
      />
    </div>
  );

