'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  layer: 0 | 1 | 2;
}

const emptySub = () => () => {};

function createFlake(width: number, height: number, randomY: boolean): Flake {
  const roll = Math.random();
  // 0: far crisp ice specks, 1: mid snow crystals, 2: soft near bokeh
  const layer: 0 | 1 | 2 = roll < 0.52 ? 0 : roll < 0.86 ? 1 : 2;

  const radius =
    layer === 0
      ? 0.9 + Math.random() * 1.1
      : layer === 1
      ? 1.9 + Math.random() * 1.7
      : 3.6 + Math.random() * 2.8;

  const speedY =
    layer === 0
      ? 16 + Math.random() * 18
      : layer === 1
      ? 30 + Math.random() * 22
      : 44 + Math.random() * 28;

  const alpha =
    layer === 0
      ? 0.25 + Math.random() * 0.3
      : layer === 1
      ? 0.5 + Math.random() * 0.35
      : 0.16 + Math.random() * 0.18;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius * 2 - Math.random() * 20,
    radius,
    speedY,
    speedX: (Math.random() - 0.35) * 9,
    swayAmp: layer === 0 ? 7 : layer === 1 ? 15 : 24,
    swayFreq: 0.4 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    alpha,
    layer,
  };
}

export const SnowCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useRef({ width: 0, height: 0 });
  const pointerWindRef = useRef(0);
  const lastScrollRef = useRef(0);
  const scrollImpulseRef = useRef(0);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const mounted = useSyncExternalStore(emptySub, () => true, () => false);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const metrics = { rafId: 0, lastTime: performance.now() };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2);
      sizeRef.current = { width: w, height: h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const initW = sizeRef.current.width;
    const initH = sizeRef.current.height;
    const count = initW < 640 ? 68 : initW < 1024 ? 100 : 145;
    const flakes: Flake[] = Array.from({ length: count }, () =>
      createFlake(initW, initH, true)
    );

    const drawStaticFrame = () => {
      const { width, height } = sizeRef.current;
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${f.alpha})`;
        ctx.fill();
      }
    };

    if (shouldReduceMotion) {
      drawStaticFrame();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const handleMouseMove = (e: MouseEvent) => {
      const w = Math.max(sizeRef.current.width, 1);
      pointerWindRef.current = ((e.clientX / w) - 0.5) * 36;
    };

    const handleScroll = () => {
      const curY = window.scrollY;
      const delta = curY - lastScrollRef.current;
      lastScrollRef.current = curY;
      scrollImpulseRef.current = Math.max(-24, Math.min(24, delta * 0.16));
    };

    const renderFrame = (now: number) => {
      if (document.hidden) {
        metrics.lastTime = now;
        metrics.rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const dt = Math.min((now - metrics.lastTime) / 1000, 0.05);
      metrics.lastTime = now;
      const elapsedSec = now * 0.001;
      const { width, height } = sizeRef.current;

      scrollImpulseRef.current *= 0.9;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const sway = Math.sin(elapsedSec * f.swayFreq + f.phase) * f.swayAmp;
        const depthScale = f.layer === 0 ? 0.55 : f.layer === 1 ? 0.95 : 1.25;

        f.x += (f.speedX + sway * 0.35 + pointerWindRef.current * depthScale) * dt;
        f.y += (f.speedY - scrollImpulseRef.current * depthScale * 14) * dt;

        if (f.x > width + f.radius * 3) f.x = -f.radius * 3;
        else if (f.x < -f.radius * 3) f.x = width + f.radius * 3;

        if (f.y > height + f.radius * 3) {
          flakes[i] = createFlake(width, height, false);
          continue;
        } else if (f.y < -f.radius * 6) {
          f.y = height + f.radius * 2;
        }

        if (f.layer === 2) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.45);
          grad.addColorStop(0, `rgba(248, 250, 252, ${f.alpha})`);
          grad.addColorStop(0.55, `rgba(186, 230, 253, ${f.alpha * 0.45})`);
          grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle =
            f.layer === 1
              ? `rgba(248, 250, 252, ${f.alpha})`
              : `rgba(186, 230, 253, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      metrics.rafId = requestAnimationFrame(renderFrame);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    metrics.rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(metrics.rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mounted, shouldReduceMotion]);

  if (!mounted) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none w-full h-full"
    />
  );
};
