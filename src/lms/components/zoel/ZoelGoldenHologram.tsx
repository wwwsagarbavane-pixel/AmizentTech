import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ZoelGoldenHologramProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  className?: string;
  onClick?: () => void;
}

// Procedural soft glowing particle sprite texture
function createParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.2, 'rgba(255, 220, 120, 0.9)');
  grad.addColorStop(0.5, 'rgba(255, 140, 20, 0.4)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Procedural intense core glow sprite texture
function createCoreGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.18, 'rgba(255, 235, 160, 0.95)');
  grad.addColorStop(0.45, 'rgba(255, 130, 10, 0.6)');
  grad.addColorStop(0.75, 'rgba(200, 50, 0, 0.2)');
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

    // 1. Scene & Transparent Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 5.8);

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

    // Hologram Main Group (Tilts with mouse)
    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // 2. Central Super Core Sprite (Hot white-gold blazing center)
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

    // 3. Dense 3D Spherical Particle Cloud (5,000 glowing golden particles)
    const particleCount = 4500;
    const sphereGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const baseRadii = new Float32Array(particleCount);
    const angles = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);

    const colorHot = new THREE.Color('#fff4cc');
    const colorGold = new THREE.Color('#ffb700');
    const colorAmber = new THREE.Color('#ff7700');
    const colorDeep = new THREE.Color('#cc3300');

    for (let i = 0; i < particleCount; i++) {
      // Concentric sphere & disk distribution
      const isDisk = i % 3 === 0;
      let r = 0.3 + Math.random() * 1.6;
      if (isDisk) {
        r = 0.6 + Math.random() * 1.5;
      }
      baseRadii[i] = r;

      const phi = isDisk ? (Math.random() - 0.5) * 0.4 + Math.PI / 2 : Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      angles[i] = theta;
      speeds[i] = (0.005 + Math.random() * 0.012) * (Math.random() > 0.5 ? 1 : -1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Color gradation: inner particles are white-hot, outer are golden-amber
      const normR = (r - 0.3) / 1.6;
      const c = new THREE.Color();
      if (normR < 0.25) {
        c.lerpColors(colorHot, colorGold, normR / 0.25);
      } else if (normR < 0.65) {
        c.lerpColors(colorGold, colorAmber, (normR - 0.25) / 0.4);
      } else {
        c.lerpColors(colorAmber, colorDeep, (normR - 0.65) / 0.35);
      }

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    sphereGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sphereGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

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

    // 4. Prominent Swirling Fiery Vortex / Solar Filament (from Image 2)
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

      const sc = new THREE.Color().lerpColors(colorHot, colorAmber, t);
      spiralColors[i * 3] = sc.r;
      spiralColors[i * 3 + 1] = sc.g;
      spiralColors[i * 3 + 2] = sc.b;
    }

    spiralGeo.setAttribute('position', new THREE.BufferAttribute(spiralPositions, 3));
    spiralGeo.setAttribute('color', new THREE.BufferAttribute(spiralColors, 3));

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
    hologramGroup.add(spiralPoints);

    // 5. High-Tech Concentric Circular HUD Tracks (from Image 2)
    const hudGroup = new THREE.Group();
    hologramGroup.add(hudGroup);

    // 5a. Outer Compass Tick Ring (Exact radial tick marks around perimeter)
    const tickPositions: number[] = [];
    const tickColors: number[] = [];
    const tickCount = 80;
    const rOuter = 2.15;

    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 5 === 0;
      const rInner = isMajor ? rOuter - 0.16 : rOuter - 0.07;

      tickPositions.push(Math.cos(angle) * rInner, Math.sin(angle) * rInner, 0);
      tickPositions.push(Math.cos(angle) * rOuter, Math.sin(angle) * rOuter, 0);

      const tc = isMajor ? colorHot : colorAmber;
      tickColors.push(tc.r, tc.g, tc.b);
      tickColors.push(tc.r, tc.g, tc.b);
    }

    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
    tickGeo.setAttribute('color', new THREE.Float32BufferAttribute(tickColors, 3));

    const tickMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const tickMesh = new THREE.LineSegments(tickGeo, tickMat);
    hudGroup.add(tickMesh);

    // 5b. Dashed Orbital Rings (Concentric circular lines with gaps)
    const ring1Positions: number[] = [];
    const segs = 140;
    const r1 = 1.95;
    for (let i = 0; i < segs; i++) {
      if (i % 8 < 5) {
        const a1 = (i / segs) * Math.PI * 2;
        const a2 = ((i + 1) / segs) * Math.PI * 2;
        ring1Positions.push(Math.cos(a1) * r1, Math.sin(a1) * r1, 0);
        ring1Positions.push(Math.cos(a2) * r1, Math.sin(a2) * r1, 0);
      }
    }
    const ring1Geo = new THREE.BufferGeometry();
    ring1Geo.setAttribute('position', new THREE.Float32BufferAttribute(ring1Positions, 3));
    const ring1Mat = new THREE.LineBasicMaterial({
      color: 0xffa020,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });
    const ring1Mesh = new THREE.LineSegments(ring1Geo, ring1Mat);
    hudGroup.add(ring1Mesh);

    // 5c. Counter-Rotating Inner Gimbal Ring
    const ring2Positions: number[] = [];
    const r2 = 1.65;
    for (let i = 0; i < segs; i++) {
      if (i % 12 < 8) {
        const a1 = (i / segs) * Math.PI * 2;
        const a2 = ((i + 1) / segs) * Math.PI * 2;
        ring2Positions.push(Math.cos(a1) * r2, Math.sin(a1) * r2, 0);
        ring2Positions.push(Math.cos(a2) * r2, Math.sin(a2) * r2, 0);
      }
    }
    const ring2Geo = new THREE.BufferGeometry();
    ring2Geo.setAttribute('position', new THREE.Float32BufferAttribute(ring2Positions, 3));
    const ring2Mat = new THREE.LineBasicMaterial({
      color: 0xffd060,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });
    const ring2Mesh = new THREE.LineSegments(ring2Geo, ring2Mat);
    ring2Mesh.rotation.x = 0.45;
    hudGroup.add(ring2Mesh);

    // 6. Interactive Mouse Tilt Tracking
    let targetRotX = 0;
    let targetRotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotY = nx * 0.45;
      targetRotX = -ny * 0.45;
    };

    const handleMouseLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    container.addEventListener('mousemove', handleMouseMove);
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
      let pulseFreq = 2.0;
      let coreScale = 1.0;

      if (currentStatus === 'thinking') {
        baseSpeed = 1.6;
        pulseFreq = 6.0;
        coreScale = 1.25;
      } else if (currentStatus === 'speaking') {
        baseSpeed = 0.9;
        pulseFreq = 4.0;
        coreScale = 1.15 + Math.sin(elapsed * 10) * 0.15;
      } else if (currentStatus === 'listening') {
        baseSpeed = 0.6;
        pulseFreq = 3.0;
      }

      // Smooth mouse tilt parallax
      hologramGroup.rotation.x += (targetRotX - hologramGroup.rotation.x) * 0.08;
      hologramGroup.rotation.y += (targetRotY - hologramGroup.rotation.y) * 0.08;

      // Rotate particle cloud & rings
      particlePoints.rotation.z += 0.003 * baseSpeed;
      particlePoints.rotation.y += 0.005 * baseSpeed;

      spiralPoints.rotation.z += 0.012 * baseSpeed;
      spiralPoints.rotation.y -= 0.008 * baseSpeed;

      tickMesh.rotation.z -= 0.002 * baseSpeed;
      ring1Mesh.rotation.z += 0.006 * baseSpeed;
      ring2Mesh.rotation.z -= 0.01 * baseSpeed;

      // Breathing Core Glow
      const corePulse = coreScale * (1 + Math.sin(elapsed * pulseFreq) * 0.12);
      coreSprite.scale.set(1.4 * corePulse, 1.4 * corePulse, 1);
      coronaSprite.scale.set(2.4 * corePulse, 2.4 * corePulse, 1);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      renderer.dispose();
      particleTexture.dispose();
      coreTexture.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      spiralGeo.dispose();
      spiralMat.dispose();
      tickGeo.dispose();
      tickMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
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
            'radial-gradient(circle, rgba(255, 140, 0, 0.22) 0%, rgba(255, 90, 0, 0.08) 45%, rgba(0, 0, 0, 0) 72%)',
          filter: 'blur(12px)'
        }}
      />

      {/* Pure 3D Hologram Canvas */}
      <div
        ref={mountRef}
        style={{ width: dimension, height: dimension }}
        className="relative z-10 block pointer-events-none drop-shadow-[0_0_35px_rgba(255,140,0,0.45)]"
      />
    </div>
  );
};

export default ZoelGoldenHologram;
