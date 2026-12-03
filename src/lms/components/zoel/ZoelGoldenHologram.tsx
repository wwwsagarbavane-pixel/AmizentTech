import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ZoelGoldenHologramProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'connecting' | 'listening' | 'thinking' | 'speaking';
  className?: string;
  onClick?: () => void;
}

// 1. High-Resolution Optical Lens-Flare Particle Texture (128x128)
function createParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)'); // Blazing white spark core
  grad.addColorStop(0.18, 'rgba(215, 250, 255, 0.98)'); // Radiant diamond cyan
  grad.addColorStop(0.38, 'rgba(0, 240, 255, 0.88)'); // Intense electric cyan
  grad.addColorStop(0.65, 'rgba(0, 120, 255, 0.45)'); // Rich sky azure
  grad.addColorStop(0.85, 'rgba(10, 45, 185, 0.15)'); // Royal sapphire feather
  grad.addColorStop(1, 'rgba(0, 30, 160, 0)'); // Pure transparent edge

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// 2. Volumetric Radiant Blue Core Glow Texture (256x256)
function createCoreGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)'); // White-hot singularity
  grad.addColorStop(0.20, 'rgba(210, 250, 255, 0.98)'); // Radiant white-cyan
  grad.addColorStop(0.44, 'rgba(0, 220, 255, 0.85)'); // Electric cyan mantle
  grad.addColorStop(0.70, 'rgba(0, 105, 255, 0.40)'); // Radiant celestial azure
  grad.addColorStop(0.88, 'rgba(10, 40, 200, 0.12)'); // Deep sapphire rim
  grad.addColorStop(1, 'rgba(0, 30, 180, 0)'); // Pure transparent edge

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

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
  const rootRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef(status);
  statusRef.current = status;

  // Determine physical pixel dimensions
  const dimension =
    size === 'sm'
      ? 280
      : size === 'md'
        ? 420
        : size === 'lg'
          ? 500
          : 580;

  useEffect(() => {
    const mountElem = mountRef.current;
    const rootElem = rootRef.current;
    if (!mountElem || !rootElem) return;

    // 1. Scene & Perspective Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 5.25);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(dimension, dimension);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0); // Pure transparency
    mountElem.innerHTML = '';
    mountElem.appendChild(renderer.domElement);

    const particleTexture = createParticleTexture();
    const coreTexture = createCoreGlowTexture();

    // Main 3D Hologram Assembly Group with natural orbital resting tilt
    const defaultRotX = 0.28;
    const defaultRotY = -0.34;
    const hologramGroup = new THREE.Group();
    hologramGroup.rotation.x = defaultRotX;
    hologramGroup.rotation.y = defaultRotY;
    scene.add(hologramGroup);

    // Color definitions
    const colorWhite = new THREE.Color('#ffffff');
    const colorCyan = new THREE.Color('#00f0ff');
    const colorSky = new THREE.Color('#0095ff');

    // =========================================================================
    // 2. NORMAL RADIANT SINGULARITY CORE (Clean White-Hot Glow & Corona)
    // =========================================================================
    const centerCoreGroup = new THREE.Group();
    hologramGroup.add(centerCoreGroup);

    // Inner Singularity Core
    const coreMaterial = new THREE.SpriteMaterial({
      map: coreTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.98,
      depthWrite: false
    });
    const coreSprite = new THREE.Sprite(coreMaterial);
    coreSprite.scale.set(0.45, 0.45, 0.45);
    centerCoreGroup.add(coreSprite);

    // Pulsing Outer Corona Halo
    const coronaMaterial = new THREE.SpriteMaterial({
      map: coreTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });
    const coronaSprite = new THREE.Sprite(coronaMaterial);
    coronaSprite.scale.set(0.90, 0.90, 0.90);
    centerCoreGroup.add(coronaSprite);

    // =========================================================================
    // 3. NORMAL 3D SPHERICAL PARTICLE CLOUD (4,800 Particles)
    // =========================================================================
    const particleCount = 4800;
    const particleGeo = new THREE.BufferGeometry();
    const basePositions = new Float32Array(particleCount * 3);
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particlePhis = new Float32Array(particleCount);
    const particleThetas = new Float32Array(particleCount);
    const particleScatterDirs = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const isOuterShell = i < 3200;
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      let r: number;
      if (isOuterShell) {
        // Outer spherical cloud shell
        r = 1.36 + Math.random() * 0.08;
      } else {
        // Inner dense halo layer
        r = 0.68 + Math.random() * 0.15;
      }

      particlePhis[i] = phi;
      particleThetas[i] = theta;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      const c = new THREE.Color();
      if (isOuterShell) {
        c.lerpColors(colorCyan, colorSky, Math.random() * 0.85);
      } else {
        c.lerpColors(colorWhite, colorCyan, Math.random() * 0.65);
      }
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;

      const dx = x || (Math.random() - 0.5);
      const dy = y || (Math.random() - 0.5);
      const dz = z || (Math.random() - 0.5);
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      const power = 0.95 + Math.random() * 1.6;
      particleScatterDirs[i * 3] = (dx / len) * power;
      particleScatterDirs[i * 3 + 1] = (dy / len) * power;
      particleScatterDirs[i * 3 + 2] = (dz / len) * power;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.94,
      depthWrite: false
    });
    const spherePoints = new THREE.Points(particleGeo, particleMat);
    hologramGroup.add(spherePoints);

    // =========================================================================
    // 4. PLANETARY CELESTIAL STARDUST RING (1,800 Particles)
    // =========================================================================
    const ringCount = 1800;
    const ringGeo = new THREE.BufferGeometry();
    const ringPositions = new Float32Array(ringCount * 3);
    const ringColors = new Float32Array(ringCount * 3);
    const ringThetas = new Float32Array(ringCount);
    const ringRadii = new Float32Array(ringCount);
    const ringSpeeds = new Float32Array(ringCount);
    const ringScatterDirs = new Float32Array(ringCount * 3);

    for (let i = 0; i < ringCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      let r: number;

      if (i < 1250) {
        // Inner dense A-Ring
        r = 1.52 + Math.pow(Math.random(), 0.85) * 0.18;
      } else {
        // Outer ethereal B-Ring
        r = 1.72 + Math.pow(Math.random(), 1.1) * 0.12;
      }

      ringThetas[i] = theta;
      ringRadii[i] = r;
      ringSpeeds[i] = 0.014 * Math.pow(1.6 / r, 1.5);

      const spreadZ = (Math.random() - 0.5) * 0.035;
      const rx = r * Math.cos(theta);
      const ry = r * Math.sin(theta);
      const rz = spreadZ;

      ringPositions[i * 3] = rx;
      ringPositions[i * 3 + 1] = ry;
      ringPositions[i * 3 + 2] = rz;

      const rc = new THREE.Color();
      if (i < 1250) {
        rc.lerpColors(colorWhite, colorCyan, Math.random() * 0.7);
      } else {
        rc.lerpColors(colorCyan, colorSky, Math.random() * 0.75);
      }
      ringColors[i * 3] = rc.r;
      ringColors[i * 3 + 1] = rc.g;
      ringColors[i * 3 + 2] = rc.b;

      const dx = rx || (Math.random() - 0.5);
      const dy = ry || (Math.random() - 0.5);
      const dz = (Math.random() - 0.5) * 0.5;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      const power = 1.0 + Math.random() * 1.8;
      ringScatterDirs[i * 3] = (dx / len) * power;
      ringScatterDirs[i * 3 + 1] = (dy / len) * power;
      ringScatterDirs[i * 3 + 2] = (dz / len) * power;
    }

    ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPositions, 3));
    ringGeo.setAttribute('color', new THREE.BufferAttribute(ringColors, 3));

    const ringMat = new THREE.PointsMaterial({
      size: 0.046,
      vertexColors: true,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.94,
      depthWrite: false
    });
    const ringPoints = new THREE.Points(ringGeo, ringMat);
    ringPoints.rotation.x = 1.15;
    ringPoints.rotation.y = 0.22;
    hologramGroup.add(ringPoints);

    // =========================================================================
    // 5. INTERACTIVE CURSOR PHYSICS & DISPLACEMENT
    // =========================================================================
    let targetRotX = defaultRotX;
    let targetRotY = defaultRotY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let isMouseInside = false;
    let mouseSpeed = 0;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let shockwavePower = 0;

    const sphereDisplacements = new Float32Array(particleCount * 3);
    const ringDisplacements = new Float32Array(ringCount * 3);
    const cursorWorldVec = new THREE.Vector3();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = rootElem.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotY = defaultRotY + nx * 0.48;
      targetRotX = defaultRotX - ny * 0.48;

      targetMouseX = nx * 2.05;
      targetMouseY = ny * 2.05;
      isMouseInside = true;
    };

    const handleMouseEnter = () => {
      isMouseInside = true;
    };

    const handleMouseDown = () => {
      shockwavePower = 1.5;
      mouseSpeed = 2.4;
    };

    const handleMouseLeave = () => {
      targetRotX = defaultRotX;
      targetRotY = defaultRotY;
      isMouseInside = false;
      targetMouseX = 0;
      targetMouseY = 0;
    };

    rootElem.addEventListener('mousemove', handleMouseMove);
    rootElem.addEventListener('mouseenter', handleMouseEnter);
    rootElem.addEventListener('mousedown', handleMouseDown);
    rootElem.addEventListener('mouseleave', handleMouseLeave);

    // =========================================================================
    // 6. ANIMATION LOOP
    // =========================================================================
    let animId: number;
    const clock = new THREE.Clock();

    let smoothSpeed = 1.0;
    let smoothPulseFreq = 1.8;
    let smoothCoreScale = 1.0;
    let smoothTiltOffset = 0;
    let smoothRingTiltX = 1.15;
    let smoothWaveAmp = 0.032;
    let smoothRingWaveAmp = 0.030;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const currentStatus = statusRef.current;

      // Status Parameter Targets (Calm, graceful, cinematic speed)
      let targetSpeed = 0.35;
      let targetPulseFreq = 0.85;
      let targetCoreScale = 1.0;
      let targetTiltOffset = 0;
      let targetRingTiltX = 1.15;
      let targetWaveAmp = 0.012;
      let waveFreq = 1.0;
      let targetRingWaveAmp = 0.008;

      if (currentStatus === 'connecting') {
        targetSpeed = 0.65;
        targetPulseFreq = 1.6;
        const ping = Math.pow(Math.max(0, Math.sin(elapsed * 2.0)), 4);
        targetCoreScale = 0.95 + ping * 0.50;
        targetWaveAmp = 0.02 + ping * 0.03;
        waveFreq = 3.0;
        targetRingWaveAmp = 0.015 + ping * 0.02;
        targetRingTiltX = 1.15 + Math.sin(elapsed * 2.0) * 0.05;
      } else if (currentStatus === 'listening') {
        targetSpeed = 0.30;
        targetPulseFreq = 1.1;
        targetCoreScale = 1.18 + Math.sin(elapsed * 2.0) * 0.05;
        targetTiltOffset = -0.10;
        targetWaveAmp = 0.016;
        waveFreq = 6.0;
        targetRingWaveAmp = 0.012;
        targetRingTiltX = 1.20;
      } else if (currentStatus === 'thinking') {
        targetSpeed = 1.2;
        targetPulseFreq = 2.4;
        targetCoreScale = 1.20 + Math.sin(elapsed * 6.0) * 0.12;
        targetWaveAmp = 0.035;
        waveFreq = 10.0;
        targetRingWaveAmp = 0.025;
        targetRingTiltX = 1.15;
      } else if (currentStatus === 'speaking') {
        targetSpeed = 0.55;
        targetPulseFreq = 1.6;
        const speechCadence =
          (Math.sin(elapsed * 2.8) * 0.40 + 0.60) *
          (Math.sin(elapsed * 5.5) * 0.30 + 0.70);
        targetCoreScale = 1.10 + speechCadence * 0.25;
        targetWaveAmp = 0.025 * speechCadence;
        waveFreq = 4.5;
        targetRingWaveAmp = 0.04 * speechCadence;
        targetRingTiltX = 1.15;
      } else {
        // IDLE: Serene, slow, meditative celestial breathing motion
        targetSpeed = 0.35;
        targetPulseFreq = 0.85;
        targetCoreScale = 1.0;
        targetTiltOffset = 0;
        targetRingTiltX = 1.15;
        targetWaveAmp = 0.012;
        waveFreq = 1.0;
        targetRingWaveAmp = 0.008;
      }

      // Smooth interpolation
      smoothSpeed += (targetSpeed - smoothSpeed) * 0.08;
      smoothPulseFreq += (targetPulseFreq - smoothPulseFreq) * 0.08;
      smoothCoreScale += (targetCoreScale - smoothCoreScale) * 0.08;
      smoothTiltOffset += (targetTiltOffset - smoothTiltOffset) * 0.08;
      smoothRingTiltX += (targetRingTiltX - smoothRingTiltX) * 0.08;
      smoothWaveAmp += (targetWaveAmp - smoothWaveAmp) * 0.1;
      smoothRingWaveAmp += (targetRingWaveAmp - smoothRingWaveAmp) * 0.12;

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.14;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.14;

      const dmx = targetMouseX - prevMouseX;
      const dmy = targetMouseY - prevMouseY;
      prevMouseX = targetMouseX;
      prevMouseY = targetMouseY;
      const moveDist = Math.sqrt(dmx * dmx + dmy * dmy);
      mouseSpeed = Math.min(2.5, mouseSpeed * 0.88 + moveDist * 3.2);

      shockwavePower *= 0.91;

      cursorWorldVec.set(smoothMouseX, smoothMouseY, 0.42);
      hologramGroup.updateMatrixWorld();
      hologramGroup.worldToLocal(cursorWorldVec);
      const lX = cursorWorldVec.x;
      const lY = cursorWorldVec.y;
      const lZ = cursorWorldVec.z;

      const maxAttractRadius = isMouseInside ? 2.50 : 0;
      const breakRadius = 0.72;

      // Update Spherical Cloud Particles
      const pArr = (particleGeo.attributes.position as THREE.BufferAttribute).array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const bx = basePositions[idx];
        const by = basePositions[idx + 1];
        const bz = basePositions[idx + 2];

        const toX = lX - bx;
        const toY = lY - by;
        const toZ = lZ - bz;
        const distSq = toX * toX + toY * toY + toZ * toZ;

        if (isMouseInside && distSq < maxAttractRadius * maxAttractRadius) {
          const dist = Math.sqrt(distSq) || 0.01;
          const reach = 1 - dist / maxAttractRadius;
          const reachSq = reach * reach;

          let targetDx: number;
          let targetDy: number;
          let targetDz: number;

          if (dist < breakRadius) {
            const breakFactor = 1 - dist / breakRadius;
            const bSq = breakFactor * breakFactor;
            const shatterForce = 1.15 + mouseSpeed * 1.35;

            targetDx = (-toX / dist) * bSq * shatterForce + particleScatterDirs[idx] * (bSq * 0.85) + dmx * bSq * 1.5;
            targetDy = (-toY / dist) * bSq * shatterForce + particleScatterDirs[idx + 1] * (bSq * 0.85) + dmy * bSq * 1.5;
            targetDz = (-toZ / dist) * bSq * shatterForce + particleScatterDirs[idx + 2] * (bSq * 0.85);
          } else {
            const attractStrength = reachSq * (0.95 + mouseSpeed * 0.6);
            targetDx = (toX / dist) * attractStrength + dmx * reachSq * 1.1;
            targetDy = (toY / dist) * attractStrength + dmy * reachSq * 1.1;
            targetDz = (toZ / dist) * attractStrength;
          }

          sphereDisplacements[idx] += (targetDx - sphereDisplacements[idx]) * 0.22;
          sphereDisplacements[idx + 1] += (targetDy - sphereDisplacements[idx + 1]) * 0.22;
          sphereDisplacements[idx + 2] += (targetDz - sphereDisplacements[idx + 2]) * 0.22;
        } else if (shockwavePower > 0.05) {
          const sw = shockwavePower * 0.75;
          sphereDisplacements[idx] += particleScatterDirs[idx] * sw;
          sphereDisplacements[idx + 1] += particleScatterDirs[idx + 1] * sw;
          sphereDisplacements[idx + 2] += particleScatterDirs[idx + 2] * sw;
        } else {
          sphereDisplacements[idx] *= 0.86;
          sphereDisplacements[idx + 1] *= 0.86;
          sphereDisplacements[idx + 2] *= 0.86;
        }

        let statusDx = 0;
        let statusDy = 0;
        let statusDz = 0;
        if (smoothWaveAmp > 0.001) {
          const wave = Math.sin(elapsed * waveFreq + particleThetas[i] * 3 + particlePhis[i] * 2) * smoothWaveAmp;
          statusDx = bx * wave;
          statusDy = by * wave;
          statusDz = bz * wave;
        }

        let px = bx + statusDx + sphereDisplacements[idx];
        let py = by + statusDy + sphereDisplacements[idx + 1];
        let pz = bz + statusDz + sphereDisplacements[idx + 2];

        const curDist = Math.sqrt(px * px + py * py);
        const maxLimitRadius = 2.06;
        if (curDist > maxLimitRadius) {
          const damp = maxLimitRadius / curDist;
          px *= damp;
          py *= damp;
        }

        pArr[idx] = px;
        pArr[idx + 1] = py;
        pArr[idx + 2] = pz;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Update Keplerian Planetary Accretion Disk Streaming
      const rArr = (ringGeo.attributes.position as THREE.BufferAttribute).array as Float32Array;
      for (let i = 0; i < ringCount; i++) {
        const idx = i * 3;

        ringThetas[i] += ringSpeeds[i] * 0.35 * smoothSpeed;
        const curTheta = ringThetas[i];
        const r = ringRadii[i];

        let statusRz = 0;
        if (smoothRingWaveAmp > 0.001) {
          statusRz = Math.sin(curTheta * 4 + elapsed * 1.5) * smoothRingWaveAmp;
        }

        const orbX = r * Math.cos(curTheta);
        const orbY = r * Math.sin(curTheta);
        const orbZ = statusRz;

        const toX = lX - orbX;
        const toY = lY - orbY;
        const toZ = lZ - orbZ;
        const distSq = toX * toX + toY * toY + toZ * toZ;

        if (isMouseInside && distSq < maxAttractRadius * maxAttractRadius) {
          const dist = Math.sqrt(distSq) || 0.01;
          const reach = 1 - dist / maxAttractRadius;
          const reachSq = reach * reach;

          let targetDx: number;
          let targetDy: number;
          let targetDz: number;

          if (dist < breakRadius) {
            const breakFactor = 1 - dist / breakRadius;
            const bSq = breakFactor * breakFactor;
            const shatterForce = 1.15 + mouseSpeed * 1.35;

            targetDx = (-toX / dist) * bSq * shatterForce + ringScatterDirs[idx] * (bSq * 0.85) + dmx * bSq * 1.5;
            targetDy = (-toY / dist) * bSq * shatterForce + ringScatterDirs[idx + 1] * (bSq * 0.85) + dmy * bSq * 1.5;
            targetDz = (-toZ / dist) * bSq * shatterForce + ringScatterDirs[idx + 2] * (bSq * 0.85);
          } else {
            const attractStrength = reachSq * (0.95 + mouseSpeed * 0.6);
            targetDx = (toX / dist) * attractStrength + dmx * reachSq * 1.1;
            targetDy = (toY / dist) * attractStrength + dmy * reachSq * 1.1;
            targetDz = (toZ / dist) * attractStrength;
          }

          ringDisplacements[idx] += (targetDx - ringDisplacements[idx]) * 0.22;
          ringDisplacements[idx + 1] += (targetDy - ringDisplacements[idx + 1]) * 0.22;
          ringDisplacements[idx + 2] += (targetDz - ringDisplacements[idx + 2]) * 0.22;
        } else if (shockwavePower > 0.05) {
          const sw = shockwavePower * 0.75;
          ringDisplacements[idx] += ringScatterDirs[idx] * sw;
          ringDisplacements[idx + 1] += ringScatterDirs[idx + 1] * sw;
          ringDisplacements[idx + 2] += ringScatterDirs[idx + 2] * sw;
        } else {
          ringDisplacements[idx] *= 0.86;
          ringDisplacements[idx + 1] *= 0.86;
          ringDisplacements[idx + 2] *= 0.86;
        }

        let rx = orbX + ringDisplacements[idx];
        let ry = orbY + ringDisplacements[idx + 1];
        let rz = orbZ + ringDisplacements[idx + 2];

        const ringDist = Math.sqrt(rx * rx + ry * ry);
        const maxRingLimitRadius = 2.06;
        if (ringDist > maxRingLimitRadius) {
          const damp = maxRingLimitRadius / ringDist;
          rx *= damp;
          ry *= damp;
        }

        rArr[idx] = rx;
        rArr[idx + 1] = ry;
        rArr[idx + 2] = rz;
      }
      ringGeo.attributes.position.needsUpdate = true;

      // Calm, Weightless Zero-Gravity Levitation
      const floatX = Math.sin(elapsed * 0.45) * 0.015;
      const floatY = Math.cos(elapsed * 0.35) * 0.015;
      hologramGroup.position.y = Math.sin(elapsed * 0.65) * 0.035;
      hologramGroup.rotation.x += (targetRotX + floatX + smoothTiltOffset - hologramGroup.rotation.x) * 0.04;
      hologramGroup.rotation.y += (targetRotY + floatY - hologramGroup.rotation.y) * 0.04;

      // Gentle, Majestic Celestial Rotation
      spherePoints.rotation.y += 0.0018 * smoothSpeed;
      ringPoints.rotation.x = smoothRingTiltX + Math.sin(elapsed * 0.7) * 0.015;
      ringPoints.rotation.z += 0.0035 * smoothSpeed;

      // Slow, Deep Celestial Breathing
      const breathCycle = Math.sin(elapsed * smoothPulseFreq);
      const orbScale = 1 + breathCycle * (currentStatus === 'thinking' ? 0.025 : 0.035);

      spherePoints.scale.set(orbScale, orbScale, orbScale);
      ringPoints.scale.set(orbScale, orbScale, orbScale);

      // Center Core Pulsing Singularity
      const corePulse = smoothCoreScale * (1 + breathCycle * 0.18 + (isMouseInside ? 0.20 : 0));
      coreSprite.scale.set(0.45 * corePulse, 0.45 * corePulse, 1);
      coronaSprite.scale.set(0.90 * corePulse, 0.90 * corePulse, 1);
      centerCoreGroup.scale.set(corePulse, corePulse, corePulse);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      rootElem.removeEventListener('mousemove', handleMouseMove);
      rootElem.removeEventListener('mouseenter', handleMouseEnter);
      rootElem.removeEventListener('mousedown', handleMouseDown);
      rootElem.removeEventListener('mouseleave', handleMouseLeave);
      renderer.dispose();
      particleTexture.dispose();
      coreTexture.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      coreMaterial.dispose();
      coronaMaterial.dispose();
    };
  }, [dimension]);

  return (
    <div
      ref={rootRef}
      onClick={onClick}
      style={{ width: dimension, height: dimension }}
      className={`relative select-none flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.03] active:scale-95 ${className}`}
    >
      {/* Pure 3D Hologram Canvas */}
      <div
        ref={mountRef}
        style={{ width: dimension, height: dimension }}
        className="relative z-10 block pointer-events-none"
      />
    </div>
  );
};

export default ZoelGoldenHologram;
