import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ZoelGoldenHologramProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  className?: string;
  onClick?: () => void;
}

// Procedural soft glowing particle sprite texture (Electric Blue / Cyan)
function createParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)'); // brilliant white spark core
  grad.addColorStop(0.2, 'rgba(0, 240, 255, 0.95)'); // intense electric cyan
  grad.addColorStop(0.5, 'rgba(0, 120, 255, 0.45)'); // rich sky azure
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Procedural intense core glow sprite texture (Glowing Cyan-Blue)
function createCoreGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)'); // brilliant white core
  grad.addColorStop(0.18, 'rgba(180, 245, 255, 0.95)'); // radiant white-cyan
  grad.addColorStop(0.45, 'rgba(0, 160, 255, 0.65)'); // vibrant blue
  grad.addColorStop(0.75, 'rgba(0, 60, 200, 0.25)'); // deep cobalt edge
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const ZoelGoldenHologram: React.FC<ZoelGoldenHologramProps> = ({
  size = 'md',
  status = 'idle',
  className = '',
  onClick
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef(status);
  statusRef.current = status;

  // Determine physical pixel dimensions
  const dimension =
    size === 'sm'
      ? 200
      : size === 'md'
        ? 280
        : size === 'lg'
          ? 360
          : 460;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Transparent Camera (Closer perspective for rich 3D depth)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 5.0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(dimension, dimension);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0); // Pure transparency - NO box!
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const particleTexture = createParticleTexture();
    const coreTexture = createCoreGlowTexture();

    // Hologram Main Group - Natural 3D orbital resting tilt
    const defaultRotX = 0.28;
    const defaultRotY = -0.34;
    const hologramGroup = new THREE.Group();
    hologramGroup.rotation.x = defaultRotX;
    hologramGroup.rotation.y = defaultRotY;
    scene.add(hologramGroup);

    // 2. Central Super Core Sprite (Hot white-cyan blazing center)
    const coreMaterial = new THREE.SpriteMaterial({
      map: coreTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.95
    });
    const coreSprite = new THREE.Sprite(coreMaterial);
    coreSprite.scale.set(1.4, 1.4, 1.4);
    hologramGroup.add(coreSprite);

    // Secondary pulsing corona sprite
    const coronaMaterial = new THREE.SpriteMaterial({
      map: coreTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.55
    });
    const coronaSprite = new THREE.Sprite(coronaMaterial);
    coronaSprite.scale.set(2.4, 2.4, 2.4);
    hologramGroup.add(coronaSprite);

    // 3. Dense 3D Spherical Particle Cloud (5,000 glowing blue particles)
    const particleCount = 4500;
    const sphereGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const baseRadii = new Float32Array(particleCount);
    const angles = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);

    const colorHot = new THREE.Color('#ffffff'); // Brilliant white
    const colorCyan = new THREE.Color('#00f0ff'); // Electric cyan
    const colorSky = new THREE.Color('#0091ff'); // Radiant sky blue

    for (let i = 0; i < particleCount; i++) {
      let r: number;
      const phi = Math.acos(2 * Math.random() - 1); // Exact uniform spherical surface projection
      const theta = Math.random() * Math.PI * 2;

      if (i < 3400) {
        // Defined 3D Spherical Orb Shell (creates a crisp, round, beautiful spherical silhouette)
        r = 1.48 + Math.random() * 0.08;
      } else {
        // Concentrated Inner Core Layer for rich 3D volumetric depth
        r = 0.76 + Math.random() * 0.16;
      }

      baseRadii[i] = r;
      angles[i] = theta;
      speeds[i] = (0.005 + Math.random() * 0.012) * (Math.random() > 0.5 ? 1 : -1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Keep particles purely radiant and glowing (NO dark colors)
      const c = new THREE.Color();
      if (i >= 3400) {
        c.lerpColors(colorHot, colorCyan, Math.random() * 0.65);
      } else {
        c.lerpColors(colorCyan, colorSky, Math.random() * 0.75);
      }

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    sphereGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sphereGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Base positions and 3D shatter dispersion vectors for interactive breakup animation
    const basePositions = new Float32Array(positions);
    const scatterDirs = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const dx = Math.random() - 0.5;
      const dy = Math.random() - 0.5;
      const dz = Math.random() - 0.5;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      const power = 0.9 + Math.random() * 1.6;
      scatterDirs[i * 3] = (dx / len) * power;
      scatterDirs[i * 3 + 1] = (dy / len) * power;
      scatterDirs[i * 3 + 2] = (dz / len) * power;
    }

    const sphereMat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.88,
      depthWrite: false
    });

    const particlePoints = new THREE.Points(sphereGeo, sphereMat);
    hologramGroup.add(particlePoints);

    // 4. Prominent Swirling Fiery Vortex / Solar Filament
    const spiralCount = 1200;
    const spiralGeo = new THREE.BufferGeometry();
    const spiralPositions = new Float32Array(spiralCount * 3);
    const spiralColors = new Float32Array(spiralCount * 3);

    for (let i = 0; i < spiralCount; i++) {
      const t = i / spiralCount;
      const arcAngle = t * Math.PI * 4.5;
      const arcR = 0.25 + Math.pow(t, 0.75) * 1.7;
      const spread = (Math.random() - 0.5) * 0.08;

      spiralPositions[i * 3] = Math.cos(arcAngle) * (arcR + spread);
      spiralPositions[i * 3 + 1] = Math.sin(arcAngle) * (arcR * 0.85 + spread);
      spiralPositions[i * 3 + 2] = Math.sin(arcAngle * 2) * 0.32 + spread;

      const sc = new THREE.Color().lerpColors(colorHot, colorSky, t);
      spiralColors[i * 3] = sc.r;
      spiralColors[i * 3 + 1] = sc.g;
      spiralColors[i * 3 + 2] = sc.b;
    }

    spiralGeo.setAttribute('position', new THREE.BufferAttribute(spiralPositions, 3));
    spiralGeo.setAttribute('color', new THREE.BufferAttribute(spiralColors, 3));

    const baseSpiralPositions = new Float32Array(spiralPositions);
    const spiralScatterDirs = new Float32Array(spiralCount * 3);
    for (let i = 0; i < spiralCount; i++) {
      const dx = Math.random() - 0.5;
      const dy = Math.random() - 0.5;
      const dz = Math.random() - 0.5;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      const power = 1.0 + Math.random() * 1.8;
      spiralScatterDirs[i * 3] = (dx / len) * power;
      spiralScatterDirs[i * 3 + 1] = (dy / len) * power;
      spiralScatterDirs[i * 3 + 2] = (dz / len) * power;
    }

    const spiralMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });
    const spiralPoints = new THREE.Points(spiralGeo, spiralMat);
    spiralPoints.rotation.x = 0.35; // 3D vortex inclination
    hologramGroup.add(spiralPoints);

    // 5. Interactive Mouse Tracking & Shatter Particle Breakup
    let targetRotX = defaultRotX;
    let targetRotY = defaultRotY;
    let targetDisperse = 0;
    let currentDisperse = 0;
    let isDispersedActive = false;
    let lastMouseMoveTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotY = defaultRotY + nx * 0.55;
      targetRotX = defaultRotX - ny * 0.55;

      // On hover movement, particles shatter and break apart outwards!
      lastMouseMoveTime = performance.now();
      targetDisperse = 0.58;
    };

    const handleMouseEnter = () => {
      lastMouseMoveTime = performance.now();
      targetDisperse = 0.52;
    };

    const handleMouseDown = () => {
      // Click shockwave: explosive shatter!
      lastMouseMoveTime = performance.now();
      targetDisperse = 0.95;
    };

    const handleMouseLeave = () => {
      targetRotX = defaultRotX;
      targetRotY = defaultRotY;
      // When mouse leaves, particles magnetically assemble back into the pristine orb!
      targetDisperse = 0;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mouseleave', handleMouseLeave);

    // 7. Animation Loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const currentStatus = statusRef.current;

      // Dynamic rotation speed based on status
      let baseSpeed = 0.4;
      let pulseFreq = 1.8; // Calming natural respiratory rhythm
      let coreScale = 1.0;

      if (currentStatus === 'thinking') {
        baseSpeed = 1.6;
        pulseFreq = 5.0;
        coreScale = 1.25;
      } else if (currentStatus === 'speaking') {
        baseSpeed = 0.9;
        pulseFreq = 3.6;
        coreScale = 1.15 + Math.sin(elapsed * 10) * 0.15;
      } else if (currentStatus === 'listening') {
        baseSpeed = 0.6;
        pulseFreq = 2.6;
      }

      // Auto-gravitate back together if mouse rests still inside container for > 350ms
      if (targetDisperse > 0 && performance.now() - lastMouseMoveTime > 350) {
        targetDisperse = 0;
      }

      // Smooth springy dispersal interpolation
      currentDisperse += (targetDisperse - currentDisperse) * 0.08;

      if (currentDisperse > 0.002) {
        isDispersedActive = true;
        const pArr = (sphereGeo.attributes.position as THREE.BufferAttribute).array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const idx = i * 3;
          pArr[idx] = basePositions[idx] + scatterDirs[idx] * currentDisperse;
          pArr[idx + 1] = basePositions[idx + 1] + scatterDirs[idx + 1] * currentDisperse;
          pArr[idx + 2] = basePositions[idx + 2] + scatterDirs[idx + 2] * currentDisperse;
        }
        sphereGeo.attributes.position.needsUpdate = true;

        const sArr = (spiralGeo.attributes.position as THREE.BufferAttribute).array as Float32Array;
        for (let i = 0; i < spiralCount; i++) {
          const idx = i * 3;
          sArr[idx] = baseSpiralPositions[idx] + spiralScatterDirs[idx] * currentDisperse;
          sArr[idx + 1] = baseSpiralPositions[idx + 1] + spiralScatterDirs[idx + 1] * currentDisperse;
          sArr[idx + 2] = baseSpiralPositions[idx + 2] + spiralScatterDirs[idx + 2] * currentDisperse;
        }
        spiralGeo.attributes.position.needsUpdate = true;
      } else if (isDispersedActive) {
        // Magnetic snap-back and reset flag so zero overhead when assembled!
        isDispersedActive = false;
        currentDisperse = 0;
        const pArr = (sphereGeo.attributes.position as THREE.BufferAttribute).array as Float32Array;
        pArr.set(basePositions);
        sphereGeo.attributes.position.needsUpdate = true;

        const sArr = (spiralGeo.attributes.position as THREE.BufferAttribute).array as Float32Array;
        sArr.set(baseSpiralPositions);
        spiralGeo.attributes.position.needsUpdate = true;
      }

      // Subtle autonomous floating 3D breath + smooth mouse tilt parallax
      const floatX = Math.sin(elapsed * 0.7) * 0.04;
      const floatY = Math.cos(elapsed * 0.5) * 0.04;
      hologramGroup.rotation.x += (targetRotX + floatX - hologramGroup.rotation.x) * 0.08;
      hologramGroup.rotation.y += (targetRotY + floatY - hologramGroup.rotation.y) * 0.08;

      // Rotate particle cloud & spiral vortex
      particlePoints.rotation.z += 0.003 * baseSpeed;
      particlePoints.rotation.y += 0.005 * baseSpeed;

      spiralPoints.rotation.z += 0.012 * baseSpeed;
      spiralPoints.rotation.y -= 0.008 * baseSpeed;

      // 3D Organic Breathing Animation (Inhale & Exhale Expansion on GPU)
      const breathCycle = Math.sin(elapsed * pulseFreq);
      const orbScale = 1 + breathCycle * 0.055;
      const spiralScale = 1 + breathCycle * 0.065;

      // Entire 3D particle sphere breathes smoothly
      particlePoints.scale.set(orbScale, orbScale, orbScale);
      spiralPoints.scale.set(spiralScale, spiralScale, spiralScale);

      // Breathing Core Glow
      const corePulse = coreScale * (1 + breathCycle * 0.15 + currentDisperse * 0.35);
      coreSprite.scale.set(1.4 * corePulse, 1.4 * corePulse, 1);
      coronaSprite.scale.set(2.4 * corePulse, 2.4 * corePulse, 1);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mouseleave', handleMouseLeave);
      renderer.dispose();
      particleTexture.dispose();
      coreTexture.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      spiralGeo.dispose();
      spiralMat.dispose();
      coreMaterial.dispose();
      coronaMaterial.dispose();
    };
  }, [dimension]);

  return (
    <div
      onClick={onClick}
      style={{ width: dimension, height: dimension }}
      className={`relative select-none flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.03] active:scale-95 ${className}`}
    >
      {/* Ambient background bloom (completely transparent edge, no square box!) */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 180, 255, 0.22) 0%, rgba(0, 110, 240, 0.08) 45%, rgba(0, 0, 0, 0) 72%)',
          filter: 'blur(12px)'
        }}
      />

      {/* Pure 3D Hologram Canvas */}
      <div
        ref={mountRef}
        style={{ width: dimension, height: dimension }}
        className="relative z-10 block pointer-events-none drop-shadow-[0_0_35px_rgba(0,180,255,0.45)]"
      />
    </div>
  );
};

export default ZoelGoldenHologram;
