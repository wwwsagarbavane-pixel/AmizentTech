import React, { useEffect, useRef, useState, useMemo } from 'react';

export type HologramTheme = 'amber' | 'sapphire' | 'emerald' | 'amethyst';
export type HologramStatus = 'idle' | 'listening' | 'thinking' | 'speaking';

export interface ZoelHologramCoreProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'responsive';
  theme?: HologramTheme;
  status?: HologramStatus;
  interactive?: boolean;
  showHudFrames?: boolean;
  showControls?: boolean;
  label?: string;
  className?: string;
  onClick?: () => void;
}

// Color palettes tailored to match the sci-fi golden hologram photo
const THEME_PALETTES: Record<
  HologramTheme,
  {
    primary: string;
    secondary: string;
    highlight: string;
    glow: string;
    deep: string;
    hudColor: string;
    bgRadial: string;
    accentHex: string;
    name: string;
  }
> = {
  amber: {
    name: 'Solar Flare (Gold)',
    primary: 'rgba(255, 150, 20, 0.95)',
    secondary: 'rgba(255, 95, 10, 0.75)',
    highlight: 'rgba(255, 235, 175, 1)',
    glow: 'rgba(255, 130, 0, 0.45)',
    deep: 'rgba(180, 50, 0, 0.3)',
    hudColor: '#FF991F',
    bgRadial: 'radial-gradient(circle, rgba(255,140,0,0.18) 0%, rgba(200,60,0,0.08) 45%, transparent 75%)',
    accentHex: '#FF8C00'
  },
  sapphire: {
    name: 'AmIzent Sapphire',
    primary: 'rgba(56, 189, 248, 0.95)',
    secondary: 'rgba(30, 117, 232, 0.75)',
    highlight: 'rgba(224, 242, 254, 1)',
    glow: 'rgba(14, 165, 233, 0.45)',
    deep: 'rgba(18, 69, 127, 0.35)',
    hudColor: '#38BDF8',
    bgRadial: 'radial-gradient(circle, rgba(30,117,232,0.2) 0%, rgba(18,69,127,0.1) 45%, transparent 75%)',
    accentHex: '#1E75E8'
  },
  emerald: {
    name: 'Matrix Cyber',
    primary: 'rgba(52, 211, 153, 0.95)',
    secondary: 'rgba(16, 185, 129, 0.75)',
    highlight: 'rgba(209, 250, 229, 1)',
    glow: 'rgba(16, 185, 129, 0.45)',
    deep: 'rgba(6, 78, 59, 0.35)',
    hudColor: '#34D399',
    bgRadial: 'radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(6,78,59,0.1) 45%, transparent 75%)',
    accentHex: '#10B981'
  },
  amethyst: {
    name: 'Quantum Violet',
    primary: 'rgba(192, 132, 252, 0.95)',
    secondary: 'rgba(147, 51, 234, 0.75)',
    highlight: 'rgba(243, 232, 255, 1)',
    glow: 'rgba(168, 85, 247, 0.45)',
    deep: 'rgba(88, 28, 135, 0.35)',
    hudColor: '#C084FC',
    bgRadial: 'radial-gradient(circle, rgba(147,51,234,0.2) 0%, rgba(88,28,135,0.1) 45%, transparent 75%)',
    accentHex: '#A855F7'
  }
};

// 3D Point in spherical coordinate space
interface Point3D {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  theta: number;
  phi: number;
  speed: number;
  size: number;
  alpha: number;
}

export const ZoelHologramCore: React.FC<ZoelHologramCoreProps> = ({
  size = 'md',
  theme = 'amber',
  status = 'idle',
  interactive = true,
  showHudFrames = true,
  showControls = false,
  label = 'ZOEL AI CORE',
  className = '',
  onClick
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [activeTheme, setActiveTheme] = useState<HologramTheme>(theme);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [targetTilt, setTargetTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Sync internal theme state if prop changes
  useEffect(() => {
    setActiveTheme(theme);
  }, [theme]);

  // Dimension mapping
  const pxSize = useMemo(() => {
    switch (size) {
      case 'sm':
        return 120;
      case 'md':
        return 220;
      case 'lg':
        return 340;
      case 'xl':
        return 460;
      case 'responsive':
      default:
        return 280;
    }
  }, [size]);

  const palette = THEME_PALETTES[activeTheme];

  // Mouse move tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTargetTilt({ x: dy * 0.45, y: -dx * 0.45 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTargetTilt({ x: 0, y: 0 });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    // Retina DPI sizing
    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const width = pxSize;
    const height = pxSize;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Generate 3D Fibonacci sphere points
    const pointCount = size === 'sm' ? 70 : size === 'md' ? 140 : 220;
    const sphereRadius = width * 0.28;
    const points: Point3D[] = [];

    for (let i = 0; i < pointCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / pointCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = sphereRadius * (0.85 + Math.random() * 0.3);
      points.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        baseRadius: r,
        theta,
        phi,
        speed: 0.003 + Math.random() * 0.006,
        size: 1 + Math.random() * 2,
        alpha: 0.3 + Math.random() * 0.7
      });
    }

    // Secondary orbital ring points (like planetary rings in the image)
    const ringPointCount = size === 'sm' ? 40 : 80;
    const ringPoints: { angle: number; radius: number; speed: number; yOffset: number }[] = [];
    for (let i = 0; i < ringPointCount; i++) {
      ringPoints.push({
        angle: (i / ringPointCount) * Math.PI * 2,
        radius: sphereRadius * (1.15 + Math.random() * 0.35),
        speed: 0.01 + Math.random() * 0.015,
        yOffset: (Math.random() - 0.5) * 12
      });
    }

    // Audio / Voice reactivity multiplier
    let voiceAmp = 0;
    let targetVoiceAmp = 0;

    const render = () => {
      time += 0.018;

      // Smooth tilt lerp
      setTilt((prev) => ({
        x: prev.x + (targetTilt.x - prev.x) * 0.1,
        y: prev.y + (targetTilt.y - prev.y) * 0.1
      }));

      // Adjust animation speed & pulse based on status
      let rotSpeedX = 0.004;
      let rotSpeedY = 0.009;
      let corePulseSpeed = 2.5;

      if (status === 'thinking') {
        rotSpeedX = 0.014;
        rotSpeedY = 0.024;
        corePulseSpeed = 6;
        targetVoiceAmp = 0.35 + Math.sin(time * 8) * 0.15;
      } else if (status === 'speaking') {
        rotSpeedX = 0.008;
        rotSpeedY = 0.016;
        corePulseSpeed = 4.5;
        // Simulated voice waveform energy modulation
        targetVoiceAmp = 0.4 + Math.abs(Math.sin(time * 5) * Math.cos(time * 3.3)) * 0.55;
      } else if (status === 'listening') {
        rotSpeedX = 0.005;
        rotSpeedY = 0.012;
        targetVoiceAmp = 0.2 + Math.sin(time * 3) * 0.1;
      } else {
        targetVoiceAmp = 0.05;
      }

      voiceAmp += (targetVoiceAmp - voiceAmp) * 0.15;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // 1. Ambient Background Glow Aura
      const ambientPulse = 1 + Math.sin(time * 2) * 0.12 + voiceAmp * 0.3;
      const bgGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, width * 0.48 * ambientPulse);
      bgGrad.addColorStop(0, palette.glow);
      bgGrad.addColorStop(0.4, palette.deep);
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, width * 0.48, 0, Math.PI * 2);
      ctx.fill();

      // 2. HUD Circular Tech Ticks & Compass Markings (from user reference image)
      ctx.save();
      ctx.translate(cx, cy);

      // Rotate outermost technical ring slowly
      const outerRingRot = time * 0.08;
      ctx.rotate(outerRingRot);

      const outerR = width * 0.43;
      ctx.strokeStyle = palette.secondary;
      ctx.lineWidth = 1;

      // Draw 60 tick marks around perimeter
      const tickCount = 60;
      for (let i = 0; i < tickCount; i++) {
        const rad = (i / tickCount) * Math.PI * 2;
        const isMajor = i % 5 === 0;
        const tickLen = isMajor ? 6 : 3;
        const r1 = outerR - tickLen;
        const r2 = outerR;

        ctx.beginPath();
        ctx.strokeStyle = isMajor ? palette.highlight : palette.secondary;
        ctx.lineWidth = isMajor ? 1.5 : 0.8;
        ctx.globalAlpha = isMajor ? 0.85 : 0.4;
        ctx.moveTo(Math.cos(rad) * r1, Math.sin(rad) * r1);
        ctx.lineTo(Math.cos(rad) * r2, Math.sin(rad) * r2);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Segmented Dashed HUD Rings
      ctx.save();
      ctx.translate(cx, cy);

      // Middle Ring with dashed telemetry
      ctx.rotate(-time * 0.14);
      ctx.beginPath();
      ctx.arc(0, 0, width * 0.37, 0, Math.PI * 2);
      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.55;
      ctx.setLineDash([12, 8, 4, 8, 24, 12]);
      ctx.stroke();

      // Inner Counter-Rotating Ring
      ctx.rotate(time * 0.28);
      ctx.beginPath();
      ctx.arc(0, 0, width * 0.32, 0, Math.PI * 2);
      ctx.strokeStyle = palette.highlight;
      ctx.lineWidth = 0.9;
      ctx.globalAlpha = 0.4 + voiceAmp * 0.4;
      ctx.setLineDash([8, 16, 32, 8]);
      ctx.stroke();
      ctx.restore();

      // 4. Radar Scan Sweep Arc (Listening & Active Mode)
      if (status === 'listening' || status === 'thinking' || status === 'speaking') {
        ctx.save();
        ctx.translate(cx, cy);
        const scanAngle = time * 2.2;
        const scanGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, width * 0.42);
        scanGrad.addColorStop(0, 'rgba(255,255,255,0)');
        scanGrad.addColorStop(1, palette.glow);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, width * 0.42, scanAngle, scanAngle + Math.PI * 0.35);
        ctx.closePath();
        ctx.fillStyle = scanGrad;
        ctx.globalAlpha = 0.25 + voiceAmp * 0.3;
        ctx.fill();
        ctx.restore();
      }

      // 5. 3D Holographic Particle Sphere
      const rotX = time * rotSpeedX + tilt.x;
      const rotY = time * rotSpeedY + tilt.y;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const focalLength = 320;
      const projectedPoints: { x: number; y: number; z: number; size: number; alpha: number }[] = [];

      for (let i = 0; i < points.length; i++) {
        const pt = points[i];

        // Orbit drift
        pt.theta += pt.speed;
        const currentR = pt.baseRadius * (1 + Math.sin(time * 3 + i) * 0.05 + voiceAmp * 0.15);
        const x0 = currentR * Math.sin(pt.phi) * Math.cos(pt.theta);
        const y0 = currentR * Math.sin(pt.phi) * Math.sin(pt.theta);
        const z0 = currentR * Math.cos(pt.phi);

        // Rotate Y
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = z0 * cosY + x0 * sinY;

        // Rotate X
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = z1 * cosX + y0 * sinX;

        // 3D Perspective Projection
        const scale = focalLength / (focalLength + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;

        // Depth alpha: Front points are brighter and larger
        const depthNorm = (z2 + sphereRadius) / (sphereRadius * 2); // 0 (far) to 1 (near)
        const alpha = Math.max(0.12, Math.min(1, pt.alpha * (0.3 + depthNorm * 0.7) + voiceAmp * 0.3));

        projectedPoints.push({
          x: px,
          y: py,
          z: z2,
          size: pt.size * scale * (1 + voiceAmp * 0.4),
          alpha
        });
      }

      // 6. Neural Filament Arcs (interconnecting cyber lines between close nodes)
      if (size !== 'sm') {
        ctx.save();
        const maxDist = sphereRadius * 0.45;
        const connCount = Math.min(projectedPoints.length, 60);

        for (let i = 0; i < connCount; i++) {
          for (let j = i + 1; j < connCount; j++) {
            const p1 = projectedPoints[i];
            const p2 = projectedPoints[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxDist) {
              const lineAlpha = (1 - dist / maxDist) * 0.28 * Math.min(p1.alpha, p2.alpha);
              ctx.strokeStyle = palette.primary;
              ctx.globalAlpha = lineAlpha;
              ctx.lineWidth = 0.7;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // 7. Draw Sphere Point Cloud
      for (let i = 0; i < projectedPoints.length; i++) {
        const pt = projectedPoints[i];
        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.z > 0 ? palette.highlight : palette.primary;

        // Front glowing nodes get bloom shadow
        if (pt.z > 20 && size !== 'sm') {
          ctx.shadowColor = palette.hudColor;
          ctx.shadowBlur = 6;
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(0.7, pt.size), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 8. Tilted Orbital Particle Stream (The prominent fiery swirl in the photo!)
      ctx.save();
      ctx.translate(cx, cy);
      // Fixed 35 deg tilt
      ctx.rotate(0.62 + tilt.y * 0.3);

      for (let i = 0; i < ringPoints.length; i++) {
        const rp = ringPoints[i];
        rp.angle += rp.speed * (1 + voiceAmp * 0.8);
        const rx = Math.cos(rp.angle) * rp.radius;
        const ry = Math.sin(rp.angle) * (rp.radius * 0.32) + rp.yOffset;

        const isFront = Math.sin(rp.angle) > 0;
        ctx.fillStyle = isFront ? palette.highlight : palette.secondary;
        ctx.globalAlpha = isFront ? 0.75 + voiceAmp * 0.25 : 0.25;

        ctx.beginPath();
        ctx.arc(rx, ry, isFront ? 1.6 : 1.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 9. Central Radiant Singularity / ARC Reactor Core
      // High-intensity white-hot nuclear core with radiant amber aura
      const corePulse = 1 + Math.sin(time * corePulseSpeed) * 0.15 + voiceAmp * 0.45;
      const coreRadius = (width * 0.08) * corePulse;

      // Outer plasma corona
      const coronaGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, coreRadius * 3.5);
      coronaGrad.addColorStop(0, palette.highlight);
      coronaGrad.addColorStop(0.2, palette.primary);
      coronaGrad.addColorStop(0.6, palette.secondary);
      coronaGrad.addColorStop(1, 'transparent');

      ctx.save();
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = coronaGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Super white-hot center
      ctx.shadowColor = palette.highlight;
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 0.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 10. Soundwave / Ripple Rings when Speaking or Listening
      if (voiceAmp > 0.1) {
        ctx.save();
        ctx.translate(cx, cy);
        for (let w = 1; w <= 3; w++) {
          const waveR = (coreRadius * 2 + ((time * 40 * w) % (width * 0.35)));
          const waveAlpha = Math.max(0, (1 - waveR / (width * 0.35)) * voiceAmp * 0.6);
          ctx.strokeStyle = palette.highlight;
          ctx.lineWidth = 1;
          ctx.globalAlpha = waveAlpha;
          ctx.beginPath();
          ctx.arc(0, 0, waveR, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.restore(); // restore dpr scale
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [pxSize, activeTheme, status, targetTilt, tilt, size, interactive, palette]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ width: pxSize, height: pxSize }}
      className={`relative select-none flex items-center justify-center cursor-pointer transition-transform duration-300 ${className}`}
    >
      {/* Radial Backlight Backdrop */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none transition-all duration-700"
        style={{ background: palette.bgRadial }}
      />

      {/* Main High-Performance Hologram Canvas */}
      <canvas
        ref={canvasRef}
        className="relative z-10 block pointer-events-none drop-shadow-[0_0_25px_rgba(255,140,0,0.35)]"
      />

      {/* Futuristic Sci-Fi HUD Framing Overlays (From User Photo Reference) */}
      {showHudFrames && size !== 'sm' && (
        <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-1.5 opacity-80">
          {/* Top HUD Frame Bar */}
          <div className="w-full flex items-center justify-between border-b border-orange-500/20 pb-1">
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-xs animate-pulse"
                style={{ backgroundColor: palette.hudColor }}
              />
              <span
                className="text-[9px] font-mono tracking-widest font-black uppercase"
                style={{ color: palette.hudColor }}
              >
                {label}
              </span>
            </div>
            {/* Top segmented telemetry bars (matches photo) */}
            <div className="flex items-center gap-0.5">
              <span className="w-3 h-1 bg-orange-400/80 rounded-xs" />
              <span className="w-2 h-1 bg-orange-400/60 rounded-xs" />
              <span className="w-4 h-1 bg-orange-400/40 rounded-xs" />
              <span className="w-1.5 h-1 bg-orange-400/20 rounded-xs" />
            </div>
          </div>

          {/* Sci-Fi Corner Brackets */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-orange-400/40 pointer-events-none" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-orange-400/40 pointer-events-none" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-orange-400/40 pointer-events-none" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-orange-400/40 pointer-events-none" />

          {/* Bottom HUD Coordinates & Mini Radar (from bottom-right of user image) */}
          <div className="w-full flex items-center justify-between border-t border-orange-500/20 pt-1">
            <div className="text-[8px] font-mono tracking-wider text-orange-400/70">
              CORE.FREQ: 142.8 GHz // {status.toUpperCase()}
            </div>
            <div className="flex items-center gap-1.5">
              <div
                className="w-3 h-3 rounded-full border border-orange-400/60 flex items-center justify-center animate-spin"
                style={{ animationDuration: '6s' }}
              >
                <div className="w-1 h-1 bg-orange-300 rounded-full" />
              </div>
              <span className="text-[8px] font-mono text-orange-400/60 font-bold">ARC-01</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Theme Switcher Quick Toggle (Optional or when hovered) */}
      {showControls && (
        <div
          className={`absolute -bottom-7 z-30 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 transition-opacity duration-200 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {(['amber', 'sapphire', 'emerald', 'amethyst'] as HologramTheme[]).map((thm) => (
            <button
              key={thm}
              type="button"
              onClick={() => setActiveTheme(thm)}
              title={THEME_PALETTES[thm].name}
              className={`w-3.5 h-3.5 rounded-full border transition-all ${
                activeTheme === thm ? 'scale-125 border-white ring-1 ring-white/60' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
              style={{ backgroundColor: THEME_PALETTES[thm].accentHex }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
