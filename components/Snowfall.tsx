
import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  radius: number;
  vx: number;
  vy: number;
  opacity: number;
  targetX?: number;
  targetY?: number;
}

interface SnowfallProps {
  isFormingHeart?: boolean;
}

const Snowfall: React.FC<SnowfallProps> = ({ isFormingHeart = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 200;

    const generateHeartPoints = (count: number) => {
      const points = [];
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2 - 20;
      const scale = Math.min(canvas.width, canvas.height) / 45;

      for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        // Heart curve formula
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        points.push({
          tx: centerX + x * scale,
          ty: centerY + y * scale
        });
      }
      return points;
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const createParticle = (atTop = false): Particle => {
      const z = Math.random() * 100;
      const radius = (1 - z / 100) * 1.5 + 0.5;
      const opacity = (1 - z / 100) * 0.4 + 0.1;
      
      return {
        x: Math.random() * canvas.width,
        y: atTop ? -10 : Math.random() * canvas.height,
        z,
        radius,
        vy: (1 - z / 100) * 0.6 + 0.4, 
        vx: (Math.random() - 0.5) * 0.2,
        opacity
      };
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle());
      }
    };

    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const heartPoints = isFormingHeart ? generateHeartPoints(particleCount) : [];

      particles.forEach((p, i) => {
        if (isFormingHeart && i < heartPoints.length) {
          // Move towards heart target
          const target = heartPoints[i];
          const dx = target.tx - p.x;
          const dy = target.ty - p.y;
          
          p.x += dx * 0.02;
          p.y += dy * 0.02;
          
          // Add a tiny bit of jitter for natural feel
          p.x += (Math.random() - 0.5) * 0.5;
          p.y += (Math.random() - 0.5) * 0.5;
          
          // Ensure they don't look completely static
          p.opacity = Math.min(p.opacity + 0.005, 0.6);
        } else {
          // Standard snowfall
          p.y += p.vy;
          p.x += p.vx;

          if (p.y > canvas.height) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        
        // Add a very soft glow if forming heart
        if (isFormingHeart) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(255, 255, 255, 0.2)";
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(update);
    };

    window.addEventListener('resize', resize);
    resize();
    update();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isFormingHeart]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
      style={{ opacity: 0.8 }}
    />
  );
};

export default Snowfall;
