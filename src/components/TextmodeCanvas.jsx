import React, { useEffect, useRef } from 'react';

const GLYPHS = '  .:-=+*#%@';

/**
 * Original lightweight HTML5 Canvas ASCII/Textmode generative backdrop.
 * Renders a subtle character density field that ripples gently and responds
 * to pointer proximity with a surgical crimson/bone wave.
 * Respects prefers-reduced-motion cleanly.
 */
export default function TextmodeCanvas({ theme = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const cellW = 18;
    const cellH = 22;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 13px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);
      const baseColor =
        theme === 'dark' ? 'rgba(242, 242, 236, 0.14)' : 'rgba(10, 10, 10, 0.12)';
      const midColor =
        theme === 'dark' ? 'rgba(242, 242, 236, 0.24)' : 'rgba(10, 10, 10, 0.2)';
      const accentColor =
        theme === 'dark' ? 'rgba(239, 73, 96, 0.72)' : 'rgba(177, 18, 38, 0.65)';

      for (let r = 0; r < rows; r += 1) {
        const py = r * cellH + cellH * 0.5;
        for (let c = 0; c < cols; c += 1) {
          const px = c * cellW + cellW * 0.5;

          const wave =
            Math.sin(c * 0.18 + t * 0.9) * 0.5 +
            Math.cos(r * 0.22 - t * 0.65) * 0.5 +
            Math.sin((c + r) * 0.11 + t * 0.4) * 0.35;

          let intensity = (wave + 1.35) / 2.7; // ~0..1
          let nearPointer = false;

          if (pointer.active) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 170) {
              const boost = (1 - dist / 170) * 0.85;
              intensity = Math.min(1, intensity + boost);
              if (dist < 115) nearPointer = true;
            }
          }

          const gIdx = Math.max(
            0,
            Math.min(GLYPHS.length - 1, Math.floor(intensity * (GLYPHS.length - 1)))
          );
          const ch = GLYPHS[gIdx];
          if (ch === ' ') continue;

          if (nearPointer) {
            ctx.fillStyle = accentColor;
          } else if (gIdx >= 7) {
            ctx.fillStyle = midColor;
          } else {
            ctx.fillStyle = baseColor;
          }

          ctx.fillText(ch, px, py);
        }
      }
    };

    resize();
    drawFrame(0);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    if (!reduceMotion) {
      const loop = (now) => {
        rafId = window.requestAnimationFrame(loop);
        // Authentic crisp textmode refresh (~16 fps) for minimal CPU usage
        if (now - lastTime < 62) return;
        lastTime = now;
        drawFrame(now * 0.001);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
    />
  );
}
