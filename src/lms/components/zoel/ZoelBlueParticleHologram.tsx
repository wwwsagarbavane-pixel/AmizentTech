import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export interface ZoelBlueParticleHologramProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  className?: string;
  onClick?: () => void;
}

// Procedural high-contrast glowing blue holographic particle texture
function createBlueParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)'); // brilliant white spark core
  grad.addColorStop(0.2, 'rgba(0, 240, 255, 0.98)'); // intense neon cyan
  grad.addColorStop(0.48, 'rgba(0, 115, 245, 0.85)'); // rich sky azure
  grad.addColorStop(0.76, 'rgba(2, 45, 140, 0.45)'); // deep cobalt contrast edge
  grad.addColorStop(1, 'rgba(0, 15, 60, 0)'); // fade to transparent
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const ZoelBlueParticleHologram: React.FC<ZoelBlueParticleHologramProps> = ({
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
      ? 260
      : size === 'md'
        ? 340
        : size === 'lg'
          ? 420
          : 500;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // ——— 1. THREE.JS SCENE SETUP (100% PURE TRANSPARENCY) ———
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
    camera.position.set(0, 0.25, 5.4);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(dimension, dimension);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0); // 100% transparent!
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false; // keep layout stable
    controls.enablePan = false;
    controls.autoRotate = false;

    const particleTexture = createBlueParticleTexture();

    // Master Hologram 3D Group
    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // Initial cinematic diagonal tilt (~28 degrees)
    hologramGroup.rotation.z = 0.45;
    hologramGroup.rotation.x = 0.15;

    // Color definitions for vibrant blue hologram
    const cWhite = new THREE.Color('#ffffff');
    const cCyan = new THREE.Color('#00f0ff');
    const cSky = new THREE.Color('#0099ff');
    const cAzure = new THREE.Color('#0066ee');
    const cCobalt = new THREE.Color('#023e8a');
    const cDeep = new THREE.Color('#001845');

    // ——— 2. 3D PARTICLE GENERATION (20,000 TOTAL BLUE PARTICLES) ———

    // A. CORE PARTICLES CLUSTER & SPIRAL NUCLEUS (4,500 particles)
    const countCore = 4500;
    const corePos = new Float32Array(countCore * 3);
    const coreCol = new Float32Array(countCore * 3);

    for (let i = 0; i < countCore; i++) {
      const isSpiral = i < 1800;
      let x = 0, y = 0, z = 0;
      let col = new THREE.Color();

      if (isSpiral) {
        // 3D Logarithmic electric core vortex
        const t = i / 1800;
        const arm = i % 3;
        const angle = t * Math.PI * 4.5 + (arm * Math.PI * 2) / 3;
        const r = Math.pow(t, 0.8) * 0.65;
        const spread = (Math.random() - 0.5) * 0.06;

        x = Math.cos(angle) * (r + spread);
        y = Math.sin(angle) * (r + spread);
        z = (Math.random() - 0.5) * 0.25;

        col.lerpColors(cWhite, cCyan, t);
      } else {
        // Dense glowing nucleus sphere
        const r = Math.pow(Math.random(), 2.0) * 0.45;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);

        const norm = r / 0.45;
        col.lerpColors(cWhite, norm > 0.4 ? cSky : cCyan, norm);
      }

      corePos[i * 3] = x;
      corePos[i * 3 + 1] = y;
      corePos[i * 3 + 2] = z;

      coreCol[i * 3] = col.r;
      coreCol[i * 3 + 1] = col.g;
      coreCol[i * 3 + 2] = col.b;
    }

    const coreGeo = new THREE.BufferGeometry();
    coreGeo.setAttribute('position', new THREE.BufferAttribute(corePos, 3));
    coreGeo.setAttribute('color', new THREE.BufferAttribute(coreCol, 3));

    const coreMat = new THREE.PointsMaterial({
      size: 0.062,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.98,
      depthWrite: false
    });
    const corePoints = new THREE.Points(coreGeo, coreMat);
    hologramGroup.add(corePoints);

    // B. SWIRLING 3D HOLOGRAPHIC RIBBON LOOP (3,500 particles)
    const countRibbon = 3500;
    const ribbonPos = new Float32Array(countRibbon * 3);
    const ribbonCol = new Float32Array(countRibbon * 3);
    const ribbonT = new Float32Array(countRibbon);
    const ribbonSpeed = new Float32Array(countRibbon);

    for (let i = 0; i < countRibbon; i++) {
      const t = Math.random();
      ribbonT[i] = t;
      ribbonSpeed[i] = 0.002 + Math.random() * 0.003;

      const a = t * Math.PI * 4.6;
      const r = 0.25 + Math.pow(t, 0.75) * 1.6;
      const spread = (Math.random() - 0.5) * (0.05 + t * 0.1);

      ribbonPos[i * 3] = Math.cos(a) * (r + spread);
      ribbonPos[i * 3 + 1] = Math.sin(a) * (r * 0.84 + spread);
      ribbonPos[i * 3 + 2] = Math.sin(a * 2.2) * (0.35 * t + 0.06) + spread;

      const col = new THREE.Color();
      if (t < 0.3) {
        col.lerpColors(cWhite, cCyan, t / 0.3);
      } else if (t < 0.7) {
        col.lerpColors(cCyan, cSky, (t - 0.3) / 0.4);
      } else {
        col.lerpColors(cSky, cCobalt, (t - 0.7) / 0.3);
      }

      ribbonCol[i * 3] = col.r;
      ribbonCol[i * 3 + 1] = col.g;
      ribbonCol[i * 3 + 2] = col.b;
    }

    const ribbonGeo = new THREE.BufferGeometry();
    ribbonGeo.setAttribute('position', new THREE.BufferAttribute(ribbonPos, 3));
    ribbonGeo.setAttribute('color', new THREE.BufferAttribute(ribbonCol, 3));

    const ribbonMat = new THREE.PointsMaterial({
      size: 0.052,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });
    const ribbonPoints = new THREE.Points(ribbonGeo, ribbonMat);
    hologramGroup.add(ribbonPoints);

    // C. CONCENTRIC 3D ORBITAL HUD RINGS (5,500 particles)
    const countRings = 5500;
    const ringPos = new Float32Array(countRings * 3);
    const ringCol = new Float32Array(countRings * 3);

    for (let i = 0; i < countRings; i++) {
      const ringType = i % 4;
      let r = 0.95;
      if (ringType === 1) r = 1.38;
      else if (ringType === 2) r = 1.76;
      else if (ringType === 3) r = 2.12;

      const a = (i / (countRings / 4)) * Math.PI * 2 + (Math.random() - 0.5) * 0.025;
      const zOffset = (Math.random() - 0.5) * 0.05;

      ringPos[i * 3] = Math.cos(a) * (r + (Math.random() - 0.5) * 0.02);
      ringPos[i * 3 + 1] = Math.sin(a) * (r + (Math.random() - 0.5) * 0.02);
      ringPos[i * 3 + 2] = zOffset;

      const rc = ringType === 3 ? cCyan : ringType === 0 ? cSky : ringType === 1 ? cAzure : cCobalt;
      ringCol[i * 3] = rc.r;
      ringCol[i * 3 + 1] = rc.g;
      ringCol[i * 3 + 2] = rc.b;
    }

    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPos, 3));
    ringGeo.setAttribute('color', new THREE.BufferAttribute(ringCol, 3));

    const ringMat = new THREE.PointsMaterial({
      size: 0.046,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    const ringPoints = new THREE.Points(ringGeo, ringMat);
    hologramGroup.add(ringPoints);

    // D. RADIAL CIRCUIT SPOKES & TEETH (4,000 particles)
    const countSpokes = 4000;
    const spokesPos = new Float32Array(countSpokes * 3);
    const spokesCol = new Float32Array(countSpokes * 3);

    const spokeRays = 64;
    for (let i = 0; i < countSpokes; i++) {
      const ray = i % spokeRays;
      const angle = (ray / spokeRays) * Math.PI * 2;
      const t = Math.random();
      const r = 1.6 + t * 0.52;

      spokesPos[i * 3] = Math.cos(angle) * r + (Math.random() - 0.5) * 0.02;
      spokesPos[i * 3 + 1] = Math.sin(angle) * r + (Math.random() - 0.5) * 0.02;
      spokesPos[i * 3 + 2] = (Math.random() - 0.5) * 0.06;

      const sc = t > 0.8 ? cCyan : t > 0.4 ? cSky : cCobalt;
      spokesCol[i * 3] = sc.r;
      spokesCol[i * 3 + 1] = sc.g;
      spokesCol[i * 3 + 2] = sc.b;
    }

    const spokesGeo = new THREE.BufferGeometry();
    spokesGeo.setAttribute('position', new THREE.BufferAttribute(spokesPos, 3));
    spokesGeo.setAttribute('color', new THREE.BufferAttribute(spokesCol, 3));

    const spokesMat = new THREE.PointsMaterial({
      size: 0.044,
      map: particleTexture,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.86,
      depthWrite: false
    });
    const spokesPoints = new THREE.Points(spokesGeo, spokesMat);
    hologramGroup.add(spokesPoints);

    // E. 3D AMBIENT SPARKS & DUST FIELD (2,500 particles)
    const countDust = 2500;
    const dustPos = new Float32Array(countDust * 3);
    const dustCol = new Float32Array(countDust * 3);

    for (let i = 0; i < countDust; i++) {
      const r = 0.4 + Math.pow(Math.random(), 0.65) * 1.85;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dustPos[i * 3 + 2] = r * Math.cos(phi);

      const dc = Math.random() > 0.6 ? cCyan : Math.random() > 0.3 ? cSky : cDeep;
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
      opacity: 0.75,
      depthWrite: false
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    hologramGroup.add(dustPoints);

    // ——— 3. ANIMATION LOOP & INTERACTIVE ROTATION ———
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const currentStatus = statusRef.current;

      let speedMult = 1.0;
      let pulse = 0;

      if (currentStatus === 'thinking') {
        speedMult = 2.4;
        pulse = 0.35 + Math.sin(time * 8) * 0.15;
      } else if (currentStatus === 'speaking') {
        speedMult = 1.7;
        pulse = 0.25 + Math.abs(Math.sin(time * 6)) * 0.22;
      } else if (currentStatus === 'listening') {
        speedMult = 1.2;
        pulse = 0.15;
      }

      // Continuous differential 3D rotations
      corePoints.rotation.z += 0.006 * speedMult;
      corePoints.rotation.y += 0.004 * speedMult;

      ribbonPoints.rotation.z += 0.012 * speedMult;
      ribbonPoints.rotation.y -= 0.005 * speedMult;

      ringPoints.rotation.z -= 0.0035 * speedMult;
      spokesPoints.rotation.z += 0.002 * speedMult;

      dustPoints.rotation.y += 0.0012 * speedMult;
      dustPoints.rotation.x = Math.sin(time * 0.25) * 0.06;

      // Flow particles along the 3D holographic ribbon loop
      const posArray = ribbonGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < countRibbon; i++) {
        ribbonT[i] = (ribbonT[i] + ribbonSpeed[i] * speedMult) % 1.0;
        const t = ribbonT[i];
        const a = t * Math.PI * 4.6;
        const r = 0.25 + Math.pow(t, 0.75) * 1.6;

        posArray[i * 3] = Math.cos(a) * r;
        posArray[i * 3 + 1] = Math.sin(a) * (r * 0.84);
        posArray[i * 3 + 2] = Math.sin(a * 2.2) * (0.35 * t + 0.06);
      }
      ribbonGeo.attributes.position.needsUpdate = true;

      // Breathing scale for core nucleus
      const coreScale = 1 + pulse + Math.sin(time * 2.5) * 0.08;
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
      ribbonGeo.dispose();
      ribbonMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      spokesGeo.dispose();
      spokesMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [dimension]);

  return (
    <div
      onClick={onClick}
      style={{ width: dimension, height: dimension }}
      className={`relative select-none flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform duration-200 hover:scale-[1.02] bg-transparent ${className}`}
      title="ZOEL 3D Blue Particle Hologram"
    >
      {/* 100% PURE SEAMLESS TRANSPARENT 3D CANVAS (No White Box, No Cutoff Disc) */}
      <div
        ref={mountRef}
        style={{ width: dimension, height: dimension }}
        className="w-full h-full block pointer-events-auto bg-transparent"
      />
    </div>
  );
};

export default ZoelBlueParticleHologram;
