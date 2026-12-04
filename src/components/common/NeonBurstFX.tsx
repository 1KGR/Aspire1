import React, { useEffect, useRef } from 'react';
import { arcadeAudio } from '../../services/arcadeAudioService';

export interface BurstOptions {
  x?: number;
  y?: number;
  count?: number;
  sound?: boolean;
}

export const triggerNeonBurst = (options?: BurstOptions) => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('aspire-neon-burst', { detail: options || {} }));
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  rotation: number;
  vRot: number;
  shape: 'star' | 'rect' | 'circle';
}

const PALETTE = [
  '#A3E635', // Electric Lime Volt
  '#D6A84F', // Warm Gold
  '#38BDF8', // Electric Cyan
  '#F59E0B', // Amber
  '#EC4899', // Hot Pink
  '#FFFFFF', // Pure White
];

export const NeonBurstFX: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const handleBurst = (e: CustomEvent<BurstOptions>) => {
      const { x, y, count = 48, sound = true } = e.detail || {};

      if (sound) {
        arcadeAudio.play('burst');
        arcadeAudio.haptic('success');
      }

      const canvas = canvasRef.current;
      if (!canvas) return;

      const originX = x !== undefined ? x : canvas.width / 2;
      const originY = y !== undefined ? y : canvas.height / 2;

      const newParticles: Particle[] = [];
      const shapes: ('star' | 'rect' | 'circle')[] = ['star', 'rect', 'circle'];

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 12;
        const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const maxLife = 50 + Math.random() * 40;

        newParticles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (Math.random() * 3 + 2), // upward bias
          size: 4 + Math.random() * 6,
          color,
          alpha: 1,
          life: 0,
          maxLife,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          shape,
        });
      }

      particlesRef.current.push(...newParticles);

      if (!animFrameRef.current) {
        startAnimation();
      }
    };

    window.addEventListener('aspire-neon-burst' as any, handleBurst);

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('aspire-neon-burst' as any, handleBurst);
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const startAnimation = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const aliveParticles: Particle[] = [];

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // gravity
        p.vx *= 0.96; // air drag
        p.vy *= 0.96;
        p.rotation += p.vRot;
        p.alpha = Math.max(0, 1 - p.life / p.maxLife);

        if (p.alpha > 0.01 && p.y < canvas.height + 20) {
          aliveParticles.push(p);

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;

          if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
          } else if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Star/Diamond
            ctx.beginPath();
            ctx.moveTo(0, -p.size);
            ctx.lineTo(p.size * 0.4, 0);
            ctx.lineTo(0, p.size);
            ctx.lineTo(-p.size * 0.4, 0);
            ctx.closePath();
            ctx.fill();
          }

          ctx.restore();
        }
      }

      particlesRef.current = aliveParticles;

      if (aliveParticles.length > 0) {
        animFrameRef.current = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = requestAnimationFrame(render);
  };

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 99999,
      }}
    />
  );
};
