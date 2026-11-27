import React, { useEffect, useRef, useState } from 'react';

export interface ZoelExactHologramProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  className?: string;
  onClick?: () => void;
}

// 3D Point for holographic particle engine
interface Particle3D {
  x: number;
  y: number;
  z: number;
  baseR: number;
  theta: number;
  phi: number;
  speed: number;
  size: number;
  brightness: number;
  colorType: 'hot' | 'gold' | 'amber' | 'ember';
}

// Radial Circuit Tooth for the outer jagged tech ring
interface CircuitTooth {
  angle: number;
  rInner: number;
  rOuter: number;
  width: number;
  opacity: number;
  hasCap: boolean;
}

export const ZoelExactHologram: React.FC<ZoelExactHologramProps> = ({
  size = 'md',
  status = 'idle',
  className = '',
  onClick
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const statusRef = useRef(status);
  statusRef.current = status;

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [targetTilt, setTargetTilt] = useState({ x: 0, y: 0 });

  const pxSize =
    size === 'sm'
      ? 240
      : size === 'md'
        ? 320
        : size === 'lg'
          ? 400
          : 480;

  // Mouse tilt tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTargetTilt({ x: dy * 0.35, y: -dx * 0.35 });
  };

  const handleMouseLeave = () => {
    setTargetTilt({ x: 0, y: 0 });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const width = pxSize;
    const height = pxSize;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const cx = width / 2;
    const cy = height / 2;
    const baseRadius = width * 0.38;

    // 1. GENERATE THE DENSE GOLDEN 3D PARTICLE SYSTEM (Matches Image)
    const particleCount = size === 'sm' ? 2200 : size === 'md' ? 3600 : 5000;
    const particles: Particle3D[] = [];

    for (let i = 0; i < particleCount; i++) {
      let r: number;
      let colorType: 'hot' | 'gold' | 'amber' | 'ember';
      let sz = 1.0;

      // Match spatial distribution from reference image:
      // - 30% in high-density outer jagged band (r: 0.75 - 0.98)
      // - 25% along the curved solar flare loop
      // - 25% in the middle swirling cyber vortex (r: 0.35 - 0.72)
      // - 20% in the white-hot blazing nuclear center (r: 0.05 - 0.32)
      const dice = Math.random();
      if (dice < 0.3) {
        // Outer circuit ring
        r = baseRadius * (0.76 + Math.random() * 0.22);
        colorType = Math.random() > 0.4 ? 'gold' : 'amber';
        sz = 0.8 + Math.random() * 1.6;
      } else if (dice < 0.55) {
        // Curved filament loop
        r = baseRadius * (0.15 + Math.pow(Math.random(), 0.7) * 0.55);
        colorType = Math.random() > 0.5 ? 'hot' : 'gold';
        sz = 1.2 + Math.random() * 1.8;
      } else if (dice < 0.8) {
        // Mid vortex
        r = baseRadius * (0.35 + Math.random() * 0.4);
        colorType = Math.random() > 0.6 ? 'gold' : 'amber';
        sz = 0.9 + Math.random() * 1.5;
      } else {
        // Core center
        r = baseRadius * (0.04 + Math.random() * 0.28);
        colorType = Math.random() > 0.4 ? 'hot' : 'gold';
        sz = 1.4 + Math.random() * 2.2;
      }

      const phi = (Math.random() - 0.5) * 0.65 + Math.PI / 2; // Concentrated around orbital plane
      const theta = Math.random() * Math.PI * 2;

      particles.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        baseR: r,
        theta,
        phi,
        speed: (0.003 + Math.random() * 0.008) * (Math.random() > 0.4 ? 1 : -1),
        size: sz,
        brightness: 0.35 + Math.random() * 0.65,
        colorType
      });
    }

    // 2. GENERATE OUTER RADIAL CIRCUIT TEETH (The jagged comb in reference photo)
    const teethCount = 76;
    const teeth: CircuitTooth[] = [];
    for (let i = 0; i < teethCount; i++) {
      const angle = (i / teethCount) * Math.PI * 2;
      // Prominent cluster in bottom-left quadrant (matching image)
      const isBottomLeft = angle > Math.PI * 0.7 && angle < Math.PI * 1.4;
      const len = isBottomLeft
        ? 0.12 + Math.random() * 0.14
        : 0.04 + Math.random() * 0.09;
      const rIn = baseRadius * (0.84 - (isBottomLeft ? 0.05 : 0));
      const rOut = rIn + baseRadius * len;

      teeth.push({
        angle,
        rInner: rIn,
        rOuter: rOut,
        width: i % 4 === 0 ? 2.0 : 1.0,
        opacity: isBottomLeft ? 0.85 : 0.45 + Math.random() * 0.35,
        hasCap: Math.random() > 0.6
      });
    }

    // 3. COLOR PALETTE CONSTANTS
    const COLOR_WHITE_HOT = 'rgba(255, 250, 220, ';
    const COLOR_GOLD = 'rgba(255, 185, 20, ';
    const COLOR_AMBER = 'rgba(255, 115, 0, ';
    const COLOR_EMBER = 'rgba(200, 50, 0, ';

    const render = () => {
      time += 0.02;

      // Smooth tilt interpolation
      setTilt((prev) => ({
        x: prev.x + (targetTilt.x - prev.x) * 0.1,
        y: prev.y + (targetTilt.y - prev.y) * 0.1
      }));

      const currentStatus = statusRef.current;
      let rotSpeedMult = 1.0;
      let pulseAmp = 0;

      if (currentStatus === 'thinking') {
        rotSpeedMult = 2.5;
        pulseAmp = 0.25 + Math.sin(time * 8) * 0.15;
      } else if (currentStatus === 'speaking') {
        rotSpeedMult = 1.8;
        pulseAmp = 0.2 + Math.abs(Math.sin(time * 6)) * 0.25;
      } else if (currentStatus === 'listening') {
        rotSpeedMult = 1.3;
        pulseAmp = 0.1;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // â€”â€”â€” 1. DARK CIRCULAR LENS / APERTURE (From Reference Photo) â€”â€”â€”
      // This dark disc allows the golden particles and bloom to burn brilliantly inside a clean white UI!
      const lensR = baseRadius * 1.14;
      const lensGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, lensR);
      lensGrad.addColorStop(0, '#090B10');
      lensGrad.addColorStop(0.65, '#07090E');
      lensGrad.addColorStop(0.88, 'rgba(7, 9, 14, 0.92)');
      lensGrad.addColorStop(0.98, 'rgba(15, 20, 28, 0.45)');
      lensGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = lensGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, lensR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle Outer Lens Amber Arc
      ctx.strokeStyle = 'rgba(255, 140, 20, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, lensR * 0.97, -0.4, Math.PI * 1.2);
      ctx.stroke();

      // â€”â€”â€” 2. EXACT SCI-FI HUD OVERLAYS (Direct from Image) â€”â€”â€”
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 150, 30, 0.45)';
      ctx.fillStyle = 'rgba(255, 140, 20, 0.75)';
      ctx.lineWidth = 1;

      // Top HUD Header Bar
      const hudY1 = cy - lensR * 0.95;
      ctx.beginPath();
      ctx.moveTo(cx - lensR * 0.85, hudY1);
      ctx.lineTo(cx + lensR * 0.75, hudY1);
      ctx.stroke();

      // Top Segmented Power Block (Exact from image)
      ctx.fillRect(cx + lensR * 0.35, hudY1 - 5, 22, 4);
      ctx.strokeRect(cx + lensR * 0.35, hudY1 - 5, 34, 4);

      // Left Caliper Tick Bar
      const hudY2 = cy - lensR * 0.42;
      ctx.beginPath();
      ctx.moveTo(cx - lensR * 1.04, hudY2);
      ctx.lineTo(cx - lensR * 0.65, hudY2);
      ctx.stroke();
      ctx.fillRect(cx - lensR * 1.04, hudY2 - 3, 7, 3);

      // Corner L-Brackets
      const bDist = lensR * 0.92;
      const bLen = 14;
      // Top-Left
      ctx.beginPath();
      ctx.moveTo(cx - bDist, cy - bDist + bLen);
      ctx.lineTo(cx - bDist, cy - bDist);
      ctx.lineTo(cx - bDist + bLen, cy - bDist);
      ctx.stroke();
      // Bottom-Right
      ctx.beginPath();
      ctx.moveTo(cx + bDist, cy + bDist - bLen);
      ctx.lineTo(cx + bDist, cy + bDist);
      ctx.lineTo(cx + bDist - bLen, cy + bDist);
      ctx.stroke();

      // Bottom Telemetry Strip & Fine Tick Bar
      const hudY3 = cy + lensR * 0.94;
      ctx.beginPath();
      ctx.moveTo(cx - lensR * 0.75, hudY3);
      ctx.lineTo(cx + lensR * 0.55, hudY3);
      ctx.stroke();

      // Bottom-Right Circular Radar Reticle (Exact from image bottom-right!)
      const radarX = cx + lensR * 0.88;
      const radarY = cy + lensR * 0.88;
      const radarR = 12;

      ctx.save();
      ctx.translate(radarX, radarY);
      ctx.beginPath();
      ctx.arc(0, 0, radarR, 0, Math.PI * 2);
      ctx.stroke();
      // Inner rotating tick
      ctx.rotate(time * 1.5);
      ctx.beginPath();
      ctx.arc(0, 0, radarR * 0.55, 0, Math.PI * 1.2);
      ctx.stroke();
      ctx.fillRect(-2, -2, 4, 4);
      ctx.restore();

      ctx.restore(); // restore HUD styling

      // â€”â€”â€” 3. ADDITIVE COMPOSITING FOR GLOWING PLASMA OVERLAYS â€”â€”â€”
      ctx.globalCompositeOperation = 'lighter';

      // 3A. Central Blazing Core (Hot White Singularity & Solar Bloom)
      const corePulse = 1 + Math.sin(time * 3) * 0.12 + pulseAmp * 0.45;
      const coreR = baseRadius * 0.18 * corePulse;

      const coreBloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.5);
      coreBloom.addColorStop(0, 'rgba(255, 255, 240, 1)');
      coreBloom.addColorStop(0.18, 'rgba(255, 220, 100, 0.95)');
      coreBloom.addColorStop(0.48, 'rgba(255, 130, 20, 0.65)');
      coreBloom.addColorStop(0.8, 'rgba(200, 60, 0, 0.25)');
      coreBloom.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = coreBloom;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 3.5, 0, Math.PI * 2);
      ctx.fill();

      // 3B. Signature Curved Solar Flare Arc (The crescent loop from reference image)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(0.35 + tilt.y * 0.4);

      ctx.strokeStyle = 'rgba(255, 220, 100, 0.85)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, baseRadius * 0.48, baseRadius * 0.32, 0.72, 0, Math.PI * 1.6);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 140, 20, 0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, baseRadius * 0.52, baseRadius * 0.35, 0.75, -0.4, Math.PI * 1.8);
      ctx.stroke();
      ctx.restore();

      // 3C. Outer Radial Circuit Teeth (The jagged comb from reference photo)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.04 * rotSpeedMult);

      for (let i = 0; i < teeth.length; i++) {
        const tooth = teeth[i];
        const a = tooth.angle;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);

        ctx.strokeStyle = `rgba(255, 160, 30, ${tooth.opacity})`;
        ctx.lineWidth = tooth.width;

        ctx.beginPath();
        ctx.moveTo(cosA * tooth.rInner, sinA * tooth.rInner);
        ctx.lineTo(cosA * tooth.rOuter, sinA * tooth.rOuter);
        ctx.stroke();

        if (tooth.hasCap) {
          ctx.fillStyle = 'rgba(255, 230, 140, 0.9)';
          ctx.fillRect(cosA * tooth.rOuter - 1, sinA * tooth.rOuter - 1, 2, 2);
        }
      }

      // Outer Broken Circular Segment Tracks
      ctx.strokeStyle = 'rgba(255, 175, 40, 0.65)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.96, 0.2, Math.PI * 0.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.96, Math.PI * 0.95, Math.PI * 1.7);
      ctx.stroke();

      // Mid Broken Segment Ring (Opposite rotation)
      ctx.rotate(-time * 0.08 * rotSpeedMult);
      ctx.strokeStyle = 'rgba(255, 140, 20, 0.55)';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.74, 0, Math.PI * 0.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.74, Math.PI * 0.75, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();

      // 3D. 3D Particle Sphere Cloud & Circuit Sparks
      const rotX = time * 0.006 * rotSpeedMult + tilt.x;
      const rotY = time * 0.012 * rotSpeedMult + tilt.y;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const focal = 320;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        pt.theta += pt.speed * rotSpeedMult;

        const x0 = pt.baseR * Math.sin(pt.phi) * Math.cos(pt.theta);
        const y0 = pt.baseR * Math.sin(pt.phi) * Math.sin(pt.theta);
        const z0 = pt.baseR * Math.cos(pt.phi);

        // 3D Rotation
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = z0 * cosY + x0 * sinY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = z1 * cosX + y0 * sinX;

        // Perspective Projection
        const scale = focal / (focal + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        const depthAlpha = Math.max(0.15, Math.min(1, (z2 + baseRadius) / (baseRadius * 2)));
        const finalAlpha = pt.brightness * depthAlpha;

        let colStr: string;
        if (pt.colorType === 'hot') colStr = COLOR_WHITE_HOT;
        else if (pt.colorType === 'gold') colStr = COLOR_GOLD;
        else if (pt.colorType === 'amber') colStr = COLOR_AMBER;
        else colStr = COLOR_EMBER;

        ctx.fillStyle = `${colStr}${finalAlpha})`;
        const drawSize = Math.max(0.7, pt.size * scale * (1 + pulseAmp * 0.3));

        ctx.beginPath();
        ctx.arc(px, py, drawSize, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore(); // restore dpr & initial state
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [pxSize, targetTilt, tilt]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ width: pxSize, height: pxSize }}
      className={`relative select-none flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.02] active:scale-95 ${className}`}
    >
      {/* Outer ambient drop glow into the white background */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 140, 0, 0.25) 0%, rgba(255, 90, 0, 0.1) 50%, transparent 75%)',
          filter: 'blur(16px)'
        }}
      />

      {/* The Exact Hologram Canvas */}
      <canvas
        ref={canvasRef}
        className="relative z-10 block pointer-events-none drop-shadow-[0_12px_40px_rgba(255,120,0,0.38)]"
      />
    </div>
  );
};

export default ZoelExactHologram;
