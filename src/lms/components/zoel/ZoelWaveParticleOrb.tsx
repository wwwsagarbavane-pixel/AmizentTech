import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ZoelWaveParticleOrbProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'connecting' | 'listening' | 'thinking' | 'speaking';
  className?: string;
  onClick?: () => void;
}

// Optical glow sprite for clean, luminous particle points
function createParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)'); // Blazing white center spark
  grad.addColorStop(0.22, 'rgba(160, 245, 255, 0.95)'); // Electric cyan halo
  grad.addColorStop(0.55, 'rgba(0, 160, 255, 0.55)'); // Radiant sky blue
  grad.addColorStop(0.82, 'rgba(10, 60, 200, 0.18)'); // Deep azure rim
  grad.addColorStop(1, 'rgba(0, 20, 80, 0)'); // Pure transparent edge

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const ZoelWaveParticleOrb: React.FC<ZoelWaveParticleOrbProps> = ({
  size = 'lg',
  status = 'idle',
  className = '',
  onClick
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef(status);
  statusRef.current = status;

  // Responsive physical pixel size
  const dimension =
    size === 'sm'
      ? 200
      : size === 'md'
        ? 280
        : size === 'lg'
          ? 360
          : 440;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Perspective Camera (Facing straight at camera, pure circle silhouette)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(dimension, dimension);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0); // 100% pure transparent background
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const particleTexture = createParticleTexture();

    // Main 3D Wave Particle Group
    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // Color definitions
    const colorWhite = new THREE.Color('#ffffff');
    const colorCyan = new THREE.Color('#00f2ff');
    const colorSky = new THREE.Color('#0088ff');
    const colorAzure = new THREE.Color('#1050cc');
    const colorNavy = new THREE.Color('#061c4d');

    // 2. Build Spherical Particle Grid (Rows of latitude dots like reference image)
    const RINGS = 58;
    const POINTS_PER_RING = 120;
    const totalParticles = RINGS * POINTS_PER_RING;

    const basePositions = new Float32Array(totalParticles * 3);
    const particlePositions = new Float32Array(totalParticles * 3);
    const particleColors = new Float32Array(totalParticles * 3);
    const ringIndices = new Float32Array(totalParticles);
    const pointIndices = new Float32Array(totalParticles);
    const particlePhis = new Float32Array(totalParticles);
    const particleThetas = new Float32Array(totalParticles);

    const R0 = 1.78; // Base sphere radius

    let pIdx = 0;
    for (let r = 0; r < RINGS; r++) {
      // Latitude angle phi from -pi/2 to pi/2 (excluding exact poles to avoid crowding)
      const latProgress = (r + 0.5) / RINGS;
      const phi = (latProgress - 0.5) * Math.PI * 0.94;
      const cosPhi = Math.cos(phi);
      const sinPhi = Math.sin(phi);

      for (let p = 0; p < POINTS_PER_RING; p++) {
        const theta = (p / POINTS_PER_RING) * Math.PI * 2;
        const cosTheta = Math.cos(theta);
        const sinTheta = Math.sin(theta);

        const x = R0 * cosPhi * cosTheta;
        const y = R0 * sinPhi;
        const z = R0 * cosPhi * sinTheta;

        const idx3 = pIdx * 3;
        basePositions[idx3] = x;
        basePositions[idx3 + 1] = y;
        basePositions[idx3 + 2] = z;

        particlePositions[idx3] = x;
        particlePositions[idx3 + 1] = y;
        particlePositions[idx3 + 2] = z;

        particlePhis[pIdx] = phi;
        particleThetas[pIdx] = theta;
        ringIndices[pIdx] = r;
        pointIndices[pIdx] = p;

        // Base color gradient (Azure to Cyan)
        const c = new THREE.Color();
        c.lerpColors(colorAzure, colorCyan, Math.random() * 0.6 + 0.2);
        particleColors[idx3] = c.r;
        particleColors[idx3 + 1] = c.g;
        particleColors[idx3 + 2] = c.b;

        pIdx++;
      }
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.054,
      vertexColors: true,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.92,
      depthWrite: false
    });

    const particlePoints = new THREE.Points(particleGeometry, particleMaterial);
    orbGroup.add(particlePoints);

    // 3. Glowing Undulating Perimeter Rim Contour (Exact match with reference image)
    const RIM_POINTS = 240;
    const rimPositions = new Float32Array(RIM_POINTS * 3);
    const rimColors = new Float32Array(RIM_POINTS * 3);

    const rimGeometry = new THREE.BufferGeometry();
    rimGeometry.setAttribute('position', new THREE.BufferAttribute(rimPositions, 3));
    rimGeometry.setAttribute('color', new THREE.BufferAttribute(rimColors, 3));

    const rimMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.88,
      linewidth: 2,
      depthWrite: false
    });

    const rimLine = new THREE.LineLoop(rimGeometry, rimMaterial);
    orbGroup.add(rimLine);

    // Secondary ethereal outer glow rim
    const rimMaterial2 = new THREE.LineBasicMaterial({
      color: new THREE.Color('#38bdf8'),
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.45,
      linewidth: 1,
      depthWrite: false
    });
    const rimLine2 = new THREE.LineLoop(rimGeometry, rimMaterial2);
    rimLine2.scale.set(1.02, 1.02, 1.02);
    orbGroup.add(rimLine2);

    // 4. Subtle Volumetric Core Glow Sprite
    const coreCanvas = document.createElement('canvas');
    coreCanvas.width = 128;
    coreCanvas.height = 128;
    const cCtx = coreCanvas.getContext('2d')!;
    const cGrad = cCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    cGrad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
    cGrad.addColorStop(0.4, 'rgba(14, 116, 224, 0.25)');
    cGrad.addColorStop(0.8, 'rgba(3, 40, 120, 0.08)');
    cGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    cCtx.fillStyle = cGrad;
    cCtx.fillRect(0, 0, 128, 128);
    const coreTexture = new THREE.CanvasTexture(coreCanvas);

    const coreSpriteMat = new THREE.SpriteMaterial({
      map: coreTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.65,
      depthWrite: false
    });
    const coreSprite = new THREE.Sprite(coreSpriteMat);
    coreSprite.scale.set(2.8, 2.8, 2.8);
    orbGroup.add(coreSprite);

    // 5. Mouse Reactive Tilting
    let targetTiltX = 0;
    let targetTiltY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetTiltX = ny * 0.18;
      targetTiltY = nx * 0.22;
    };
    const handleMouseLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // 6. Smooth Animation Loop
    let animId: number;
    let startTime = performance.now();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const now = performance.now();
      const elapsed = (now - startTime) * 0.001;
      const currentStatus = statusRef.current;

      // Dynamics based on current status
      let waveSpeed = 1.0;
      let waveAmp = 1.0;
      let pulseIntensity = 1.0;

      if (currentStatus === 'speaking') {
        waveSpeed = 1.75;
        waveAmp = 1.55;
        pulseIntensity = 1.35;
      } else if (currentStatus === 'listening') {
        waveSpeed = 1.35;
        waveAmp = 1.25;
        pulseIntensity = 1.15;
      } else if (currentStatus === 'thinking') {
        waveSpeed = 1.5;
        waveAmp = 1.4;
        pulseIntensity = 1.2;
      }

      const t = elapsed * waveSpeed;

      // Update 3D Wavy Particle Grid
      const pos = particleGeometry.attributes.position.array as Float32Array;
      const col = particleGeometry.attributes.color.array as Float32Array;

      for (let i = 0; i < totalParticles; i++) {
        const phi = particlePhis[i];
        const theta = particleThetas[i];
        const cosPhi = Math.cos(phi);
        const sinPhi = Math.sin(phi);
        const cosTheta = Math.cos(theta);
        const sinTheta = Math.sin(theta);

        // 3D Harmonic Wavy Displacement matching reference image
        const w1 = Math.sin(theta * 6.0 + t * 1.6 + phi * 2.5) * 0.11;
        const w2 = Math.cos(theta * 4.0 - t * 1.9 + phi * 3.2) * 0.08;
        const w3 = Math.sin(phi * 5.0 + t * 1.3) * 0.06;
        const w4 = Math.sin(theta * 10.0 + t * 2.4) * Math.cos(phi * 8.0) * 0.04;

        const radialDisp = (w1 + w2 + w3 + w4) * waveAmp;
        const r = R0 + radialDisp;

        const idx3 = i * 3;
        const x = r * cosPhi * cosTheta;
        const y = r * sinPhi;
        const z = r * cosPhi * sinTheta;

        pos[idx3] = x;
        pos[idx3 + 1] = y;
        pos[idx3 + 2] = z;

        // Depth & Edge Fresnel Shading (Edge particles glow white-cyan like reference image)
        // Camera looks along +Z axis towards (0,0,0)
        const normalZ = cosPhi * sinTheta; // z component of unit normal
        const isRim = Math.abs(normalZ) < 0.32; // perpendicular to camera view vector

        if (isRim) {
          // Intense neon edge glow
          col[idx3] = colorWhite.r * 0.9 + colorCyan.r * 0.1;
          col[idx3 + 1] = colorWhite.g * 0.9 + colorCyan.g * 0.1;
          col[idx3 + 2] = colorWhite.b * 0.9 + colorCyan.b * 0.1;
        } else if (normalZ > 0) {
          // Front facing particles: vibrant electric sky blue
          const frontFactor = normalZ; // 0 to 1
          col[idx3] = THREE.MathUtils.lerp(colorCyan.r, colorSky.r, frontFactor);
          col[idx3 + 1] = THREE.MathUtils.lerp(colorCyan.g, colorSky.g, frontFactor);
          col[idx3 + 2] = THREE.MathUtils.lerp(colorCyan.b, colorSky.b, frontFactor);
        } else {
          // Back hemisphere particles: deeper sapphire so front waves stand out crisp
          col[idx3] = colorAzure.r * 0.45;
          col[idx3 + 1] = colorAzure.g * 0.45;
          col[idx3 + 2] = colorAzure.b * 0.45;
        }
      }

      particleGeometry.attributes.position.needsUpdate = true;
      particleGeometry.attributes.color.needsUpdate = true;

      // Update Undulating Rim Silhouette Ribbon
      const rPos = rimGeometry.attributes.position.array as Float32Array;
      const rCol = rimGeometry.attributes.color.array as Float32Array;

      for (let p = 0; p < RIM_POINTS; p++) {
        const theta = (p / RIM_POINTS) * Math.PI * 2;
        const cosTheta = Math.cos(theta);
        const sinTheta = Math.sin(theta);

        // Calculate wave at the silhouette equator (phi = 0)
        const rw1 = Math.sin(theta * 6.0 + t * 1.6) * 0.11;
        const rw2 = Math.cos(theta * 4.0 - t * 1.9) * 0.08;
        const rw4 = Math.sin(theta * 10.0 + t * 2.4) * 0.04;
        const rRad = R0 + (rw1 + rw2 + rw4) * waveAmp;

        const idx3 = p * 3;
        rPos[idx3] = rRad * cosTheta;
        rPos[idx3 + 1] = rRad * sinTheta;
        rPos[idx3 + 2] = 0.02; // in XY silhouette plane

        // Glowing white/cyan rim color
        const pulse = 0.85 + Math.sin(t * 3.0 + theta * 4.0) * 0.15;
        rCol[idx3] = colorCyan.r * pulse;
        rCol[idx3 + 1] = colorCyan.g * pulse;
        rCol[idx3 + 2] = colorCyan.b * pulse;
      }
      rimGeometry.attributes.position.needsUpdate = true;
      rimGeometry.attributes.color.needsUpdate = true;

      // Gentle, Smooth Cosmic Levitation & Tilt
      orbGroup.rotation.y += 0.0035 * waveSpeed;
      orbGroup.rotation.x += (targetTiltX - orbGroup.rotation.x) * 0.05;
      orbGroup.rotation.z += (targetTiltY - orbGroup.rotation.z) * 0.05;

      // Deep Breathing Scale
      const breath = 1.0 + Math.sin(t * 1.5) * 0.028 * pulseIntensity;
      orbGroup.scale.set(breath, breath, breath);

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
      particleGeometry.dispose();
      particleMaterial.dispose();
      rimGeometry.dispose();
      rimMaterial.dispose();
      rimMaterial2.dispose();
      coreSpriteMat.dispose();
    };
  }, [dimension]);

  return (
    <div
      onClick={onClick}
      className={`relative select-none flex items-center justify-center cursor-pointer transition-transform duration-500 hover:scale-[1.03] active:scale-95 ${className}`}
      style={{ width: dimension, height: dimension }}
    >
      {/* 1. Deep Ethereal Diffusion Aura (Zero clipping, expands smoothly into background) */}
      <div className="pointer-events-none absolute -inset-8 sm:-inset-14 rounded-full bg-gradient-to-tr from-sky-400/25 via-blue-500/20 to-indigo-500/10 blur-[50px] sm:blur-[70px] animate-pulse" />

      {/* 2. WebGL 3D Wave Particle Canvas */}
      <div
        ref={mountRef}
        style={{ width: dimension, height: dimension }}
        className="relative z-10 block pointer-events-auto"
      />
    </div>
  );
};

export default ZoelWaveParticleOrb;
