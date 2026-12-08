import { useEffect, useRef } from 'react';

export function HeroGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let mouseX = -9999;
    let mouseY = -9999;

    const cellSize = 48;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft Serif Health atmospheric radial washes on right & top-right
      const grad1 = ctx.createRadialGradient(
        width * 0.82,
        height * 0.25,
        20,
        width * 0.82,
        height * 0.25,
        width * 0.55
      );
      grad1.addColorStop(0, 'rgba(109, 226, 255, 0.28)');
      grad1.addColorStop(0.55, 'rgba(139, 206, 255, 0.14)');
      grad1.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(
        width * 0.65,
        height * 0.72,
        20,
        width * 0.65,
        height * 0.72,
        width * 0.45
      );
      grad2.addColorStop(0, 'rgba(179, 83, 226, 0.14)');
      grad2.addColorStop(0.6, 'rgba(85, 177, 255, 0.08)');
      grad2.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;

      // Subtle animated grid cells
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * cellSize;
          const y = r * cellSize;

          const wave = Math.sin(c * 0.45 + time * 0.9) * Math.cos(r * 0.45 - time * 0.7);
          const dx = x + cellSize / 2 - mouseX;
          const dy = y + cellSize / 2 - mouseY;
          const dist = Math.hypot(dx, dy);
          const hoverBoost = dist < 190 ? (1 - dist / 190) * 0.22 : 0;

          // Bias visual density gently to right side so left hero typography remains razor crisp
          const xBias = Math.max(0, (x / Math.max(width, 1) - 0.28) * 1.15);

          if (wave > 0.48 || hoverBoost > 0.04) {
            const alpha = Math.min(0.28, (wave > 0.48 ? (wave - 0.48) * 0.22 * xBias : 0) + hoverBoost);
            if (alpha > 0.01) {
              ctx.fillStyle =
                (c + r) % 3 === 0
                  ? `rgba(16, 88, 229, ${alpha * 0.55})`
                  : (c + r) % 3 === 1
                    ? `rgba(109, 226, 255, ${alpha * 0.75})`
                    : `rgba(179, 83, 226, ${alpha * 0.45})`;
              ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
            }
          }
        }
      }

      // Crisp architectural grid lines
      ctx.strokeStyle = 'rgba(16, 88, 229, 0.055)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * cellSize + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * cellSize + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      if (!prefersReducedMotion) {
        time += 0.014;
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
}

export function WaveMeshCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let phase = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const lines = 10;

      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const baseY = (height / (lines + 1)) * (i + 1);
        const amp = 18 + i * 2.5;
        const freq = 0.0045 + i * 0.0003;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.22 + (i % 3) * 0.12})`;
        ctx.lineWidth = 1.5;

        for (let x = 0; x <= width; x += 12) {
          const y =
            baseY +
            Math.sin(x * freq + phase + i * 0.55) * amp +
            Math.cos(x * freq * 0.6 - phase * 0.7) * (amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        phase += 0.015;
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ mixBlendMode: 'soft-light' }}
    />
  );
}
