import React, { useEffect, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const DriftingLeaf: React.FC<{ index: number }> = ({ index }) => {
  const side = useMemo(() => (Math.random() > 0.5 ? 'left' : 'right'), []);
  const startX = useMemo(() => {
    return side === 'left' ? Math.random() * 20 : 80 + Math.random() * 20;
  }, [side]);

  const duration = useMemo(() => 40 + Math.random() * 50, []);
  const delay = useMemo(() => Math.random() * -100, []);
  const xOffset = useMemo(() => (side === 'left' ? 15 : -15), [side]);

  return (
    <motion.div
      initial={{ y: -20, x: `${startX}%`, opacity: 0, rotate: 0 }}
      animate={{ 
        y: '110vh', 
        x: [
          `${startX}%`, 
          `${startX + xOffset}%`, 
          `${startX + xOffset * 0.4}%`, 
        ],
        opacity: [0, 0, 0.15, 0.15, 0],
        rotate: [0, 90, 180, 270, 360] 
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "linear",
        times: [0, 0.1, 0.4, 0.8, 1]
      }}
      className="absolute w-1.5 h-1.5 bg-stone-700 rounded-sm blur-[0.5px]"
    />
  );
};

const FoliageCluster: React.FC<{ x: number; y: number; scale: number; opacity: number; color: string }> = ({ x, y, scale, opacity, color }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} style={{ opacity }}>
    <ellipse cx="0" cy="0" rx="10" ry="6" fill={color} />
    <ellipse cx="5" cy="3" rx="8" ry="5" fill={color} />
    <ellipse cx="-4" cy="2" rx="7" ry="4" fill={color} />
  </g>
);

const DenseTree: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const isLeft = side === 'left';
  
  // Procedurally generate foliage clusters for the canopy
  const clusters = useMemo(() => {
    const arr = [];
    const count = 45; // High density
    for (let i = 0; i < count; i++) {
      // Logic to place clusters mostly at branch tips and upper canopy
      const r = Math.random();
      const angle = (Math.random() * 140 - 70) * (Math.PI / 180);
      const dist = 150 + Math.random() * 250;
      
      arr.push({
        x: 100 + Math.cos(angle) * dist,
        y: 400 - Math.sin(angle) * dist - (Math.random() * 100),
        scale: 0.8 + Math.random() * 1.5,
        opacity: 0.6 + Math.random() * 0.4,
        color: Math.random() > 0.3 ? '#000000' : (Math.random() > 0.5 ? '#1a1a1a' : '#2a2a2a')
      });
    }
    return arr;
  }, []);

  return (
    <div className={`relative w-[40vw] h-[110%] opacity-95 ${isLeft ? 'scale-x-[-1]' : ''} translate-y-[5%]`}>
      <svg viewBox="0 0 400 800" className="w-full h-full preserve-3d">
        <defs>
          <filter id={`treeBlur-${side}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" />
          </filter>
          <radialGradient id={`baseGlow-${side}`} cx="50%" cy="100%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Thick, massive trunk - mostly off-screen bottom */}
        <path 
          d="M50 800 L350 800 Q300 600 220 400 Q180 200 190 0 L210 0 Q220 200 280 400 Q350 600 350 800 Z" 
          fill="#000000" 
        />
        
        {/* Dense branch network */}
        <g stroke="#000000" fill="none" strokeLinecap="round" strokeLinejoin="round" filter={`url(#treeBlur-${side})`}>
          {/* Primary limbs */}
          <path d="M210 450 Q120 380 40 320" strokeWidth="22" />
          <path d="M220 380 Q320 300 380 220" strokeWidth="18" />
          <path d="M205 320 Q100 220 80 120" strokeWidth="16" />
          <path d="M215 250 Q300 150 320 50" strokeWidth="14" />
          
          {/* Secondary splits (dense framing) */}
          <path d="M120 385 Q80 340 20 330" strokeWidth="10" />
          <path d="M80 120 Q40 80 10 50" strokeWidth="8" />
          <path d="M300 280 Q350 240 390 230" strokeWidth="9" />
          <path d="M310 120 Q360 80 390 40" strokeWidth="7" />
          <path d="M200 150 Q180 80 195 20" strokeWidth="12" />
        </g>

        {/* Massive Foliage Clusters */}
        <g filter={`url(#treeBlur-${side})`}>
          {clusters.map((c, i) => (
            <FoliageCluster key={i} {...c} />
          ))}
        </g>
      </svg>
      {/* Heavy base grounding shadow */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/40 to-transparent z-[-1]" />
    </div>
  );
};

const ProceduralTrees: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 100, stiffness: 50 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const translateX = useTransform(smoothX, [0, window.innerWidth], [15, -15]);
  const translateY = useTransform(smoothY, [0, window.innerHeight], [5, -5]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 bg-[#07080c] overflow-hidden">
      {/* Distant background with deep charcoal vignetting */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080c] via-[#0b0c14] to-[#07080c]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

      {/* Massive framing trees */}
      <motion.div
        style={{ x: translateX, y: translateY }}
        className="absolute inset-0 z-[1] flex justify-between items-end px-0 pb-0 overflow-visible"
      >
        <div className="-translate-x-[15%]">
           <DenseTree side="left" />
        </div>
        <div className="translate-x-[15%]">
           <DenseTree side="right" />
        </div>
      </motion.div>

      {/* Deep Ground Mist - framing the center text area */}
      <div className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-t from-[#07080c] via-[#07080c]/80 to-transparent z-[2] opacity-80" />

      {/* Drifting Leaves (Grayscale) */}
      <div className="absolute inset-0 z-[3]">
        {[...Array(12)].map((_, i) => (
          <DriftingLeaf key={i} index={i} />
        ))}
      </div>
      
      {/* Thick Ground line */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-black z-[4]" />
    </div>
  );
};

export default ProceduralTrees;