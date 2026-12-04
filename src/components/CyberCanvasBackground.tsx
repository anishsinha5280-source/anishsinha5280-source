import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tone: 'cyan' | 'lime' | 'muted';
}

export function CyberCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -1000, y: -1000, active: false };
    let particles: Particle[] = [];

    const initParticles = () => {
      const count = width < 768 ? 18 : 34;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: idx % 7 === 0 ? 2 : 1.4,
        tone: idx % 5 === 0 ? 'lime' : idx % 3 === 0 ? 'cyan' : 'muted',
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);

      // Architectural coordinate grid
      const step = 48;
      ctx.strokeStyle = 'rgba(37, 54, 74, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Subtle top-right cyan and top-left lime ambient lighting
      const cyanGlow = ctx.createRadialGradient(
        width * 0.78,
        height * 0.16,
        0,
        width * 0.78,
        height * 0.16,
        Math.max(width, height) * 0.45
      );
      cyanGlow.addColorStop(0, 'rgba(92, 225, 230, 0.065)');
      cyanGlow.addColorStop(1, 'rgba(8, 13, 23, 0)');
      ctx.fillStyle = cyanGlow;
      ctx.fillRect(0, 0, width, height);

      const limeGlow = ctx.createRadialGradient(
        width * 0.18,
        height * 0.22,
        0,
        width * 0.18,
        height * 0.22,
        Math.max(width, height) * 0.36
      );
      limeGlow.addColorStop(0, 'rgba(195, 248, 92, 0.04)');
      limeGlow.addColorStop(1, 'rgba(8, 13, 23, 0)');
      ctx.fillStyle = limeGlow;
      ctx.fillRect(0, 0, width, height);
    };

    const renderFrame = () => {
      drawStaticGrid();

      if (pointer.active) {
        const ptrGlow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
        ptrGlow.addColorStop(0, 'rgba(92, 225, 230, 0.05)');
        ptrGlow.addColorStop(1, 'rgba(8, 13, 23, 0)');
        ctx.fillStyle = ptrGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw particles and sparse local links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19600) {
            const alpha = (1 - Math.sqrt(distSq) / 140) * 0.14;
            ctx.strokeStyle = `rgba(92, 225, 230, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle =
          p.tone === 'lime'
            ? 'rgba(195, 248, 92, 0.55)'
            : p.tone === 'cyan'
              ? 'rgba(92, 225, 230, 0.55)'
              : 'rgba(129, 145, 171, 0.35)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(renderFrame);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      if (prefersReducedMotion) return;
      if (document.hidden) {
        window.cancelAnimationFrame(animId);
      } else {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      drawStaticGrid();
    } else {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);
      document.addEventListener('visibilitychange', onVisibilityChange);
      animId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
