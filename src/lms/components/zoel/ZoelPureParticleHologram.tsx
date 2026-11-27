import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export interface ZoelPureParticleHologramProps {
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
  grad.addColorStop(0.25, 'rgba(255, 225, 120, 0.9)');
  grad.addColorStop(0.55, 'rgba(255, 130, 15, 0.45)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const ZoelPureParticleHologram: React.FC<ZoelPureParticleHologramProps> = ({
  size = 'md',
  status = 'idle',
  className = '',
  onClick
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef(status);
  statusRef.current = status;

  const dimension =
    size === 'sm'
      ? 240
      : size === 'md'
        ? 320
        : size === 'lg'
          ? 400
          : 480;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // â€”â€”â€” 1. THREE.JS SCENE SETUP â€”â€”â€”
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.2, 5.6);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(dimension, dimension);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0); // Pure transparency
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false;
    controls.enablePan = false;

    const particleTexture = createParticleTexture();

    // Master Particle Group
    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // Color definitions matching the golden reference image
    const cWhite = new THREE.Color('#ffffff');
    const cHotGold = new THREE.Color('#ffe28a');
    const cGold = new THREE.Color('#ffb300');
    const cAmber = new THREE.Color('#ff7300');
    const cDeepEmber = new THREE.Color('#d9480f');

    // â€”â€”â€” 2. PURE PARTICLE GENERATION (18,000 TOTAL PARTICLES) â€”â€”â€”

    // A. CORE PARTICLE CLUSTER (4,000 particles inside center)
    const countCore = 4000;
    const corePos = new Float32Array(countCore * 3);
    const coreCol = new Float32Array(countCore * 3);

    for (let i = 0; i < countCore; i++) {
      const r = Math.pow(Math.random(), 1.8) * 0.55;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * 0.9 + Math.PI / 2;

      corePos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      corePos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      corePos[i * 3 + 2] = r * Math.cos(phi);

      const norm = r / 0.55;
      const col = new THREE.Color().lerpColors(cWhite, norm > 0.4 ? cAmber : cHotGold, norm);
      coreCol[i * 3] = col.r;
      coreCol[i * 3 + 1] = col.g;
      coreCol[i * 3 + 2] = col.b;
    }

    const coreGeo = new THREE.BufferGeometry();
    coreGeo.setAttribute('position', new THREE.BufferAttribute(corePos, 3));
    coreGeo.setAttribute('color', new THREE.BufferAttribute(coreCol, 3));

    const coreMat = new THREE.PointsMaterial({
      size: 0.065,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });
    const corePoints = new THREE.Points(coreGeo, coreMat);
    hologramGroup.add(corePoints);

    // B. SWIRLING SOLAR FLARE ARC (2,500 particles tracing the signature loop)
    const countArc = 2500;
    const arcPos = new Float32Array(countArc * 3);
    const arcCol = new Float32Array(countArc * 3);

    for (let i = 0; i < countArc; i++) {
      const t = i / countArc;
      const a = t * Math.PI * 4.2;
      const r = 0.18 + Math.pow(t, 0.72) * 1.65;
      const spread = (Math.random() - 0.5) * 0.07;

      arcPos[i * 3] = Math.cos(a) * (r + spread);
      arcPos[i * 3 + 1] = Math.sin(a) * (r * 0.85 + spread);
      arcPos[i * 3 + 2] = Math.sin(a * 2.2) * 0.35 + spread;

      const ac = new THREE.Color().lerpColors(cWhite, cAmber, Math.pow(t, 0.8));
      arcCol[i * 3] = ac.r;
      arcCol[i * 3 + 1] = ac.g;
      arcCol[i * 3 + 2] = ac.b;
    }

    const arcGeo = new THREE.BufferGeometry();
    arcGeo.setAttribute('position', new THREE.BufferAttribute(arcPos, 3));
    arcGeo.setAttribute('color', new THREE.BufferAttribute(arcCol, 3));

    const arcMat = new THREE.PointsMaterial({
      size: 0.055,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.98,
      depthWrite: false
    });
    const arcPoints = new THREE.Points(arcGeo, arcMat);
    hologramGroup.add(arcPoints);

    // C. CONCENTRIC ORBITAL PARTICLE RINGS (5,500 particles forming HUD circles)
    const countRings = 5500;
    const ringPos = new Float32Array(countRings * 3);
    const ringCol = new Float32Array(countRings * 3);

    for (let i = 0; i < countRings; i++) {
      // 4 distinct concentric radii matching the reference photo
      const ringType = i % 4;
      let r = 0.9;
      if (ringType === 1) r = 1.35;
      else if (ringType === 2) r = 1.72;
      else if (ringType === 3) r = 2.05;

      // Add segment gaps (dashed ring feel)
      const a = (i / (countRings / 4)) * Math.PI * 2 + (Math.random() - 0.5) * 0.02;
      const zOffset = (Math.random() - 0.5) * 0.04;

      ringPos[i * 3] = Math.cos(a) * (r + (Math.random() - 0.5) * 0.02);
      ringPos[i * 3 + 1] = Math.sin(a) * (r + (Math.random() - 0.5) * 0.02);
      ringPos[i * 3 + 2] = zOffset;

      const rc = ringType === 3 ? cHotGold : ringType === 0 ? cHotGold : cGold;
      ringCol[i * 3] = rc.r;
      ringCol[i * 3 + 1] = rc.g;
      ringCol[i * 3 + 2] = rc.b;
    }

    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPos, 3));
    ringGeo.setAttribute('color', new THREE.BufferAttribute(ringCol, 3));

    const ringMat = new THREE.PointsMaterial({
      size: 0.048,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.88,
      depthWrite: false
    });
    const ringPoints = new THREE.Points(ringGeo, ringMat);
    hologramGroup.add(ringPoints);

    // D. OUTER RADIAL CIRCUIT TEETH (4,000 particles creating the jagged comb edge)
    const countTeeth = 4000;
    const teethPos = new Float32Array(countTeeth * 3);
    const teethCol = new Float32Array(countTeeth * 3);

    const toothRays = 72;
    for (let i = 0; i < countTeeth; i++) {
      const rayIndex = i % toothRays;
      const angle = (rayIndex / toothRays) * Math.PI * 2;

      // Bottom-left quadrant has longer, denser teeth (exact from reference photo)
      const isBottomLeft = angle > Math.PI * 0.7 && angle < Math.PI * 1.45;
      const maxLen = isBottomLeft ? 0.38 : 0.18;
      const t = Math.random();
      const r = 1.95 + t * maxLen;

      teethPos[i * 3] = Math.cos(angle) * r + (Math.random() - 0.5) * 0.02;
      teethPos[i * 3 + 1] = Math.sin(angle) * r + (Math.random() - 0.5) * 0.02;
      teethPos[i * 3 + 2] = (Math.random() - 0.5) * 0.05;

      const tc = isBottomLeft ? (t > 0.7 ? cHotGold : cAmber) : cAmber;
      teethCol[i * 3] = tc.r;
      teethCol[i * 3 + 1] = tc.g;
      teethCol[i * 3 + 2] = tc.b;
    }

    const teethGeo = new THREE.BufferGeometry();
    teethGeo.setAttribute('position', new THREE.BufferAttribute(teethPos, 3));
    teethGeo.setAttribute('color', new THREE.BufferAttribute(teethCol, 3));

    const teethMat = new THREE.PointsMaterial({
      size: 0.05,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    const teethPoints = new THREE.Points(teethGeo, teethMat);
    hologramGroup.add(teethPoints);

    // E. 3D AMBIENT SPARKS & DUST (2,000 floating particles)
    const countDust = 2000;
    const dustPos = new Float32Array(countDust * 3);
    const dustCol = new Float32Array(countDust * 3);

    for (let i = 0; i < countDust; i++) {
      const r = 0.5 + Math.pow(Math.random(), 0.6) * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dustPos[i * 3 + 2] = r * Math.cos(phi);

      const dc = Math.random() > 0.6 ? cHotGold : cDeepEmber;
      dustCol[i * 3] = dc.r;
      dustCol[i * 3 + 1] = dc.g;
      dustCol[i * 3 + 2] = dc.b;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 0.038,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.6,
      depthWrite: false
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    hologramGroup.add(dustPoints);

    // â€”â€”â€” 3. ANIMATION LOOP â€”â€”â€”
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const currentStatus = statusRef.current;

      let speedMult = 1.0;
      let pulse = 0;

      if (currentStatus === 'thinking') {
        speedMult = 2.4;
        pulse = 0.35 + Math.sin(t * 8) * 0.15;
      } else if (currentStatus === 'speaking') {
        speedMult = 1.7;
        pulse = 0.25 + Math.abs(Math.sin(t * 6)) * 0.25;
      } else if (currentStatus === 'listening') {
        speedMult = 1.2;
      }

      // Continuous 3D rotations of particle streams
      corePoints.rotation.z += 0.005 * speedMult;
      corePoints.rotation.y += 0.003 * speedMult;

      arcPoints.rotation.z += 0.014 * speedMult;
      arcPoints.rotation.y -= 0.006 * speedMult;

      ringPoints.rotation.z -= 0.004 * speedMult;
      teethPoints.rotation.z += 0.002 * speedMult;

      dustPoints.rotation.y += 0.0015 * speedMult;
      dustPoints.rotation.x = Math.sin(t * 0.2) * 0.05;

      // Pulsing scale for breathing effect
      const coreScale = 1 + pulse + Math.sin(t * 2.5) * 0.08;
      corePoints.scale.setScalar(coreScale);

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      controls.dispose();
      renderer.dispose();
      particleTexture.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      arcGeo.dispose();
      arcMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      teethGeo.dispose();
      teethMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
    };
  }, [dimension]);

  return (
    <div
      onClick={onClick}
      style={{ width: dimension, height: dimension }}
      className={`relative select-none flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform duration-200 hover:scale-[1.02] ${className}`}
    >
      {/* Dark Circular Aperture / Lens Backdrop:
          Allows the 18,000 glowing golden particles to burn with maximum sci-fi luminosity
          while the entire surrounding webpage remains crisp, clean, minimalist white! */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, #080D1A 0%, #0B1120 52%, rgba(11, 17, 32, 0.88) 68%, transparent 100%)',
          boxShadow: '0 16px 40px -10px rgba(18, 69, 127, 0.22), 0 0 35px rgba(255, 140, 0, 0.25)'
        }}
      />

      {/* Pure Three.js Particle Engine Canvas */}
      <div
        ref={mountRef}
        style={{ width: dimension, height: dimension }}
        className="relative z-10 block pointer-events-auto"
      />
    </div>
  );
};

export default ZoelPureParticleHologram;
