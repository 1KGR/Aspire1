import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  alpha: number;
}

const CONFETTI_COLORS = [
  '#F59E0B', // Sovereign Gold
  '#06B6D4', // Sovereign Cyan
  '#10B981', // Victory Green
  '#F43F5E', // Neo Coral
  '#8B5CF6', // Royal Violet
  '#FFFFFF', // Pure White
];

export const ConfettiCannon: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let animId: number;
    let particles: Particle[] = [];

    const triggerBurst = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const w = (canvas.width = window.innerWidth);
      const h = (canvas.height = window.innerHeight);

      particles = [];
      const particleCount = Math.min(100, Math.floor(w / 12));

      // Dual cannon burst from bottom corners toward center
      for (let i = 0; i < particleCount; i++) {
        const fromLeft = i % 2 === 0;
        const startX = fromLeft ? w * 0.15 : w * 0.85;
        const startY = h * 0.9;
        const angle = fromLeft
          ? -Math.PI / 3 - Math.random() * 0.4
          : -Math.PI * 0.65 + Math.random() * 0.4;
        const speed = 14 + Math.random() * 12;

        particles.push({
          x: startX,
          y: startY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 7 + Math.random() * 6,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          alpha: 1,
        });
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let startTime: number | null = null;
      const duration = 2500;

      const render = (time: number) => {
        if (!startTime) startTime = time;
        const elapsed = time - startTime;

        ctx.clearRect(0, 0, w, h);

        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.38; // gravity
          p.vx *= 0.985; // friction
          p.rotation += p.vRot;
          p.alpha = Math.max(0, 1 - elapsed / duration);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 1.5;

          // Draw chunky Neo-brutalist square confetti
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        });

        if (elapsed < duration) {
          animId = requestAnimationFrame(render);
        } else {
          ctx.clearRect(0, 0, w, h);
        }
      };

      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(render);
    };

    window.addEventListener('aspire1-trigger-confetti', triggerBurst);
    return () => {
      window.removeEventListener('aspire1-trigger-confetti', triggerBurst);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
};
