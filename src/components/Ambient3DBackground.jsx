import { useEffect, useRef } from 'react';

function readBrandRgb() {
  const fallback = [20, 184, 166];
  if (typeof window === 'undefined') return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--brand-500')
    .trim();
  const parts = raw.split(/\s+/).map(Number);
  return parts.length === 3 && parts.every((n) => Number.isFinite(n)) ? parts : fallback;
}

function isDarkMode() {
  return (
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );
}

// Create a subtle 3D network cluster (icosahedral-inspired nodes & floating depth particles)
function createScene() {
  const nodes = [];
  const rings = 3;
  for (let r = 0; r < rings; r += 1) {
    const count = 8 + r * 4;
    const radius = 140 + r * 115;
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + r * 0.45;
      const elevation = (Math.sin(i * 1.7 + r * 2.1) * 0.45) * 140;
      nodes.push({
        x: Math.cos(angle) * radius,
        y: elevation,
        z: Math.sin(angle) * radius,
        size: r === 0 ? 2.4 : r === 1 ? 1.9 : 1.4,
        phase: i * 0.7 + r * 1.3,
      });
    }
  }

  // Soft floating 3D dust / micro-nodes around the outer depth field
  const particles = Array.from({ length: 28 }, (_, i) => {
    const theta = i * 2.39996;
    const spread = 180 + ((i * 67) % 360);
    return {
      x: Math.cos(theta) * spread,
      y: (((i * 97) % 420) - 210) * 0.9,
      z: Math.sin(theta) * spread,
      size: 1.1 + (i % 3) * 0.65,
      speed: 0.35 + (i % 5) * 0.12,
      phase: i * 0.9,
    };
  });

  // Pre-compute gentle connections between nearby nodes
  const edges = [];
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 170) {
        edges.push([i, j, 1 - dist / 170]);
      }
    }
  }

  return { nodes, particles, edges };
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

    const scene = createScene();
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let startTime = performance.now();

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
      const nx = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      pointer.targetX = nx;
      pointer.targetY = ny;
    };

    const project = (x, y, z, rotY, rotX, cx, cy, fov) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const depth = fov + z2;
      const scale = depth > 120 ? fov / depth : 0.01;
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

      const [r, g, b] = readBrandRgb();
      const dark = isDarkMode();

      ctx.clearRect(0, 0, width, height);

      // Anchor 3D center slightly to the right on wide Hero screens for natural balance
      const isWide = width >= 1024;
      const cx = mode === 'hero' && isWide ? width * 0.68 : width * 0.52;
      const cy = mode === 'hero' ? height * 0.48 : height * 0.5;
      const fov = 640;

      // Subtle 3D tilted floor grid for depth perception
      const gridAlpha = dark ? 0.1 : 0.075;
      ctx.save();
      ctx.lineWidth = 1;
      const gridY = mode === 'hero' ? 210 : 250;
      const gridTilt = 0.48 + pointer.y * 0.03;
      const gridSpin = elapsed * 0.018 + pointer.x * 0.05;
      const gridSpan = 640;
      const step = 80;
      for (let i = -gridSpan; i <= gridSpan; i += step) {
        const a1 = project(i, gridY, -gridSpan, gridSpin, gridTilt, cx * 0.96, cy, fov);
        const a2 = project(i, gridY, gridSpan, gridSpin, gridTilt, cx * 0.96, cy, fov);
        const fade = 1 - Math.abs(i) / (gridSpan + 120);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(gridAlpha * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a1.sx, a1.sy);
        ctx.lineTo(a2.sx, a2.sy);
        ctx.stroke();

        const b1 = project(-gridSpan, gridY, i, gridSpin, gridTilt, cx * 0.96, cy, fov);
        const b2 = project(gridSpan, gridY, i, gridSpin, gridTilt, cx * 0.96, cy, fov);
        ctx.beginPath();
        ctx.moveTo(b1.sx, b1.sy);
        ctx.lineTo(b2.sx, b2.sy);
        ctx.stroke();
      }
      ctx.restore();

      const rotY = elapsed * 0.085 + pointer.x * 0.22;
      const rotX = 0.28 + Math.sin(elapsed * 0.18) * 0.07 + pointer.y * 0.12;

      // Project network nodes
      const projectedNodes = scene.nodes.map((n) => {
        const floatY = n.y + Math.sin(elapsed * 0.7 + n.phase) * 9;
        return {
          ...project(n.x, floatY, n.z, rotY, rotX, cx, cy, fov),
          baseSize: n.size,
        };
      });

      // Draw translucent wireframe edges
      const edgeBase = dark ? 0.2 : 0.13;
      ctx.lineWidth = 0.9;
      for (let i = 0; i < scene.edges.length; i += 1) {
        const [aIdx, bIdx, strength] = scene.edges[i];
        const p1 = projectedNodes[aIdx];
        const p2 = projectedNodes[bIdx];
        const depthFade = Math.max(0.15, Math.min(1, ((p1.scale + p2.scale) * 0.5 - 0.55) * 1.1));
        const alpha = edgeBase * strength * depthFade;
        if (alpha < 0.015) continue;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }

      // Draw soft nodes with subtle halo
      projectedNodes.forEach((p) => {
        const radius = Math.max(0.9, p.baseSize * p.scale);
        const alpha = Math.max(0.14, Math.min(dark ? 0.7 : 0.5, (p.scale - 0.45) * 0.85));

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.24).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw ambient depth particles
      scene.particles.forEach((pt) => {
        const py = pt.y + Math.sin(elapsed * pt.speed + pt.phase) * 14;
        const p = project(pt.x, py, pt.z, rotY * 0.65, rotX * 0.8, cx, cy, fov);
        const alpha = Math.max(0.08, Math.min(dark ? 0.45 : 0.28, (p.scale - 0.4) * 0.55));
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(0.8, pt.size * p.scale), 0, Math.PI * 2);
        ctx.fill();
      });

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
      {/* Soft ambient volumetric light orbs */}
      <div className="animate-float-slow absolute -right-24 -top-20 h-[26rem] w-[26rem] rounded-full bg-brand-400/20 blur-[90px] dark:bg-brand-500/15" />
      <div className="animate-float-slower absolute -left-28 bottom-0 h-[22rem] w-[22rem] rounded-full bg-sky-300/20 blur-[85px] dark:bg-brand-600/10" />
      {/* Subtle 3D geometric glass ring accent */}
      <div className="animate-orbit-slow absolute right-[8%] top-[14%] hidden h-52 w-52 rounded-[2.5rem] border border-brand-500/15 bg-gradient-to-br from-white/30 to-transparent backdrop-blur-[1px] dark:border-brand-400/10 dark:from-brand-400/5 lg:block" />
      {/* Interactive 3D perspective canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />
    </div>
  );
}
