import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export interface ZoelUltronHologramProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  className?: string;
  onClick?: () => void;
}

export const ZoelUltronHologram: React.FC<ZoelUltronHologramProps> = ({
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
      ? 220
      : size === 'md'
        ? 300
        : size === 'lg'
          ? 380
          : 480;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // â€”â€”â€” 1. SCENE, CAMERA & RENDERER â€”â€”â€”
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0.3, 5.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(dimension, dimension);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0); // Transparent background
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false; // keep layout stable in widget
    controls.enablePan = false;
    controls.autoRotate = false;

    // â€”â€”â€” 2. ULTRON COLOR PALETTE â€”â€”â€”
    const C_HOT = 0xffe680;
    const C_BRIGHT = 0xffaa30;
    const C_MID = 0xdd7700;
    const C_DIM = 0x994400;
    const C_FAINT = 0x552200;

    function lineMat(color: number, opacity = 1) {
      return new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
    }

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // Helpers for sphere rings & meridians
    function latRing(radius: number, lat: number, segs = 90) {
      const r = radius * Math.cos(lat);
      const y = radius * Math.sin(lat);
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    }

    function meridian(radius: number, lon: number, segs = 90) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= segs; i++) {
        const lat = (i / segs) * Math.PI - Math.PI / 2;
        pts.push(
          new THREE.Vector3(
            radius * Math.cos(lat) * Math.cos(lon),
            radius * Math.sin(lat),
            radius * Math.cos(lat) * Math.sin(lon)
          )
        );
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    }

    // â€”â€”â€” 3. ULTRON LAYER 1: OUTER WIREFRAME SHELL & CROSS BANDS â€”â€”â€”
    const outerShell = new THREE.Group();
    const R1 = 1.95;

    // Latitude rings
    for (let i = -12; i <= 12; i++) {
      const lat = (i / 12) * (Math.PI / 2) * 0.95;
      const opacity = i % 3 === 0 ? 0.45 : 0.12;
      const color = i % 3 === 0 ? C_MID : C_FAINT;
      outerShell.add(new THREE.Line(latRing(R1, lat, 80), lineMat(color, opacity)));
    }

    // Meridians
    for (let i = 0; i < 20; i++) {
      const lon = (i / 20) * Math.PI * 2;
      const isMajor = i % 5 === 0;
      outerShell.add(
        new THREE.Line(
          meridian(R1, lon, 80),
          lineMat(isMajor ? C_MID : C_FAINT, isMajor ? 0.55 : 0.1)
        )
      );
    }

    // 4 Bright Cross Meridians (The iconic Ultron "plus" cross shape)
    const CROSS_LINES = 12;
    const CROSS_SPREAD = 0.22;
    for (let i = 0; i < 4; i++) {
      const lon = (i / 4) * Math.PI * 2;
      for (let j = 0; j < CROSS_LINES; j++) {
        const t = (j / (CROSS_LINES - 1)) * 2 - 1;
        const offset = (t * CROSS_SPREAD) / 2;
        const falloff = 1 - Math.abs(t) * 0.7;
        const opacity = 0.8 * falloff;
        const color = Math.abs(t) < 0.3 ? C_BRIGHT : C_MID;
        outerShell.add(
          new THREE.Line(meridian(R1, lon + offset, 120), lineMat(color, opacity))
        );
      }
    }

    // Bright Equator Band
    const EQ_LINES = 14;
    const EQ_SPREAD = 0.28;
    for (let j = 0; j < EQ_LINES; j++) {
      const t = (j / (EQ_LINES - 1)) * 2 - 1;
      const offset = (t * EQ_SPREAD) / 2;
      const falloff = 1 - Math.abs(t) * 0.65;
      const opacity = 0.75 * falloff;
      const color = Math.abs(t) < 0.3 ? C_BRIGHT : C_MID;
      outerShell.add(
        new THREE.Line(latRing(R1, offset, 120), lineMat(color, opacity))
      );
    }
    orbGroup.add(outerShell);

    // â€”â€”â€” 4. ULTRON LAYER 2: SECONDARY SHELL & PARTIAL ARCS â€”â€”â€”
    const shell2 = new THREE.Group();
    const R2 = 2.08;
    for (let i = 0; i < 14; i++) {
      const lat = (Math.random() - 0.5) * Math.PI * 0.85;
      const startLon = Math.random() * Math.PI * 2;
      const arcLen = 0.3 + Math.random() * 1.2;
      const pts: THREE.Vector3[] = [];
      const segs = 40;
      const r = R2 * Math.cos(lat);
      const y = R2 * Math.sin(lat);
      for (let j = 0; j <= segs; j++) {
        const a = startLon + (j / segs) * arcLen;
        pts.push(new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)));
      }
      shell2.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          lineMat(C_MID, 0.25 + Math.random() * 0.25)
        )
      );
    }
    orbGroup.add(shell2);

    // â€”â€”â€” 5. ULTRON LAYER 3: INNER GEODESIC SPIRALS & WIREFRAME CORE â€”â€”â€”
    const innerCore = new THREE.Group();
    const R3 = 0.88;

    for (let s = 0; s < 6; s++) {
      const pts: THREE.Vector3[] = [];
      const turns = 2.5 + Math.random() * 1.5;
      const segs = 180;
      const phase = (s / 6) * Math.PI * 2;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const lat = t * Math.PI - Math.PI / 2;
        const lon = t * turns * Math.PI * 2 + phase;
        pts.push(
          new THREE.Vector3(
            R3 * Math.cos(lat) * Math.cos(lon),
            R3 * Math.sin(lat),
            R3 * Math.cos(lat) * Math.sin(lon)
          )
        );
      }
      innerCore.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          lineMat(C_BRIGHT, 0.35 + Math.random() * 0.2)
        )
      );
    }
    orbGroup.add(innerCore);

    // Innermost Icosahedron Core
    const icoGeo = new THREE.IcosahedronGeometry(0.24, 1);
    const icoEdges = new THREE.EdgesGeometry(icoGeo);
    const icoWireMat = lineMat(C_HOT, 0.95);
    const icoWire = new THREE.LineSegments(icoEdges, icoWireMat);
    orbGroup.add(icoWire);

    // Center Glowing Sphere
    const coreSphereMat = new THREE.MeshBasicMaterial({
      color: C_HOT,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });
    const coreSphere = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), coreSphereMat);
    orbGroup.add(coreSphere);

    // Corona glow sprite
    const coreCanvas = document.createElement('canvas');
    coreCanvas.width = 128;
    coreCanvas.height = 128;
    const cCtx = coreCanvas.getContext('2d')!;
    const cGrad = cCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    cGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    cGrad.addColorStop(0.2, 'rgba(255, 220, 100, 0.9)');
    cGrad.addColorStop(0.55, 'rgba(255, 120, 10, 0.45)');
    cGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    cCtx.fillStyle = cGrad;
    cCtx.fillRect(0, 0, 128, 128);
    const coreGlowTex = new THREE.CanvasTexture(coreCanvas);

    const coronaSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coreGlowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.9
      })
    );
    coronaSprite.scale.set(1.5, 1.5, 1);
    orbGroup.add(coronaSprite);

    // â€”â€”â€” 6. INTEGRATED PARTICLE ENGINE: DENSE 3D GOLDEN CLOUD â€”â€”â€”
    const particleCount = 3600;
    const pPos = new Float32Array(particleCount * 3);
    const pCol = new Float32Array(particleCount * 3);

    const cHot = new THREE.Color('#fff4cc');
    const cGold = new THREE.Color('#ffb300');
    const cAmber = new THREE.Color('#ff7300');

    for (let i = 0; i < particleCount; i++) {
      const isDisk = i % 4 === 0;
      const r = isDisk ? 0.6 + Math.random() * 1.4 : 0.4 + Math.random() * 1.55;
      const phi = isDisk ? (Math.random() - 0.5) * 0.35 + Math.PI / 2 : Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = r * Math.cos(phi);

      const norm = (r - 0.4) / 1.55;
      const c = new THREE.Color().lerpColors(cHot, norm > 0.5 ? cAmber : cGold, norm);
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      map: coreGlowTex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    const particleCloud = new THREE.Points(pGeo, pMat);
    orbGroup.add(particleCloud);

    // â€”â€”â€” 7. SWIRLING SOLAR ARC FILAMENT (From Reference Image) â€”â€”â€”
    const arcCount = 1000;
    const arcPos = new Float32Array(arcCount * 3);
    const arcCol = new Float32Array(arcCount * 3);

    for (let i = 0; i < arcCount; i++) {
      const t = i / arcCount;
      const a = t * Math.PI * 4;
      const r = 0.25 + Math.pow(t, 0.7) * 1.65;
      const spread = (Math.random() - 0.5) * 0.06;

      arcPos[i * 3] = Math.cos(a) * (r + spread);
      arcPos[i * 3 + 1] = Math.sin(a) * (r * 0.88 + spread);
      arcPos[i * 3 + 2] = Math.sin(a * 2) * 0.3 + spread;

      const ac = new THREE.Color().lerpColors(cHot, cAmber, t);
      arcCol[i * 3] = ac.r;
      arcCol[i * 3 + 1] = ac.g;
      arcCol[i * 3 + 2] = ac.b;
    }

    const arcGeo = new THREE.BufferGeometry();
    arcGeo.setAttribute('position', new THREE.BufferAttribute(arcPos, 3));
    arcGeo.setAttribute('color', new THREE.BufferAttribute(arcCol, 3));
    const arcPoints = new THREE.Points(
      arcGeo,
      new THREE.PointsMaterial({
        size: 0.052,
        vertexColors: true,
        map: coreGlowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.95,
        depthWrite: false
      })
    );
    orbGroup.add(arcPoints);

    // â€”â€”â€” 8. HUD COMPASS TICK RING (From Reference Photo) â€”â€”â€”
    const tickPositions: number[] = [];
    const tickCount = 72;
    const rTick = 2.12;

    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const rIn = isMajor ? rTick - 0.15 : rTick - 0.06;
      tickPositions.push(Math.cos(angle) * rIn, Math.sin(angle) * rIn, 0);
      tickPositions.push(Math.cos(angle) * rTick, Math.sin(angle) * rTick, 0);
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
    const tickMesh = new THREE.LineSegments(
      tickGeo,
      new THREE.LineBasicMaterial({
        color: C_BRIGHT,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
      })
    );
    orbGroup.add(tickMesh);

    // â€”â€”â€” 9. ULTRON ORBITING DEBRIS WITH SATELLITE TRAILS â€”â€”â€”
    const debrisGeos = [
      new THREE.IcosahedronGeometry(0.015, 0),
      new THREE.TetrahedronGeometry(0.018, 0),
      new THREE.OctahedronGeometry(0.02, 0)
    ];

    interface DebrisInfo {
      orbitR: number;
      speed: number;
      tiltX: number;
      tiltZ: number;
      phase: number;
    }

    const debrisList: THREE.Mesh[] = [];
    for (let i = 0; i < 70; i++) {
      const geo = debrisGeos[i % debrisGeos.length];
      const mat = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.6 ? C_BRIGHT : C_MID,
        transparent: true,
        opacity: 0.4 + Math.random() * 0.5,
        blending: THREE.AdditiveBlending
      });
      const mesh = new THREE.Mesh(geo, mat);
      const orbitR = 1.3 + Math.random() * 1.8;
      const speed = (0.15 + Math.random() * 0.4) * (Math.random() > 0.5 ? 1 : -1);
      const tiltX = (Math.random() - 0.5) * Math.PI * 0.8;
      const tiltZ = (Math.random() - 0.5) * Math.PI * 0.5;
      const phase = Math.random() * Math.PI * 2;
      mesh.userData = { orbitR, speed, tiltX, tiltZ, phase } satisfies DebrisInfo;
      debrisList.push(mesh);
      orbGroup.add(mesh);
    }

    // â€”â€”â€” 10. ULTRON SWEEPING SCAN RINGS â€”â€”â€”
    function makeScanRing(radius: number) {
      const geo = new THREE.RingGeometry(radius - 0.012, radius + 0.012, 80);
      const mat = new THREE.MeshBasicMaterial({
        color: C_BRIGHT,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const m = new THREE.Mesh(geo, mat);
      m.rotation.x = Math.PI / 2;
      return m;
    }
    const scanRing1 = makeScanRing(R1);
    orbGroup.add(scanRing1);

    // â€”â€”â€” 11. ANIMATION LOOP â€”â€”â€”
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const currentStatus = statusRef.current;

      // React to status
      let speedMult = 1.0;
      let surge = 0;

      if (currentStatus === 'thinking') {
        speedMult = 2.4;
        surge = 0.35 + Math.sin(t * 8) * 0.2;
      } else if (currentStatus === 'speaking') {
        speedMult = 1.6;
        surge = 0.25 + Math.abs(Math.sin(t * 6)) * 0.25;
      } else if (currentStatus === 'listening') {
        speedMult = 1.2;
      }

      // Shell & Panel rotations
      outerShell.rotation.y += 0.002 * speedMult;
      shell2.rotation.y -= 0.0015 * speedMult;
      innerCore.rotation.y -= 0.006 * speedMult;
      innerCore.rotation.z += 0.003 * speedMult;

      icoWire.rotation.x += 0.01 * speedMult;
      icoWire.rotation.y += 0.014 * speedMult;

      // Particle rotations
      particleCloud.rotation.y += 0.004 * speedMult;
      particleCloud.rotation.z += 0.002 * speedMult;
      arcPoints.rotation.z += 0.012 * speedMult;
      arcPoints.rotation.y -= 0.006 * speedMult;

      tickMesh.rotation.z -= 0.003 * speedMult;

      // Pulsing Core
      const pulse = (1 + surge + Math.sin(t * 2.5) * 0.1);
      coreSphere.scale.setScalar(pulse);
      coronaSprite.scale.set(1.5 * pulse, 1.5 * pulse, 1);

      // Debris orbits
      debrisList.forEach((d) => {
        const u = d.userData as DebrisInfo;
        const a = t * u.speed * speedMult + u.phase;
        d.position.set(
          u.orbitR * Math.cos(a) * Math.cos(u.tiltX),
          u.orbitR * Math.sin(u.tiltX) * Math.sin(a * 0.8) + Math.sin(a * 0.4 + u.tiltZ) * 0.15,
          u.orbitR * Math.sin(a) * Math.cos(u.tiltZ)
        );
        d.rotation.x += 0.02;
      });

      // Scan ring sweep
      const scanY = Math.sin(t * 0.6 * speedMult) * R1;
      scanRing1.position.y = scanY;
      const scanS = Math.sqrt(Math.max(0, R1 * R1 - scanY * scanY)) / R1;
      scanRing1.scale.set(scanS, scanS, 1);
      (scanRing1.material as THREE.MeshBasicMaterial).opacity = 0.25 * scanS;

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      controls.dispose();
      renderer.dispose();
      coreGlowTex.dispose();
      icoGeo.dispose();
      icoEdges.dispose();
      pGeo.dispose();
      pMat.dispose();
      arcGeo.dispose();
      tickGeo.dispose();
      scanRing1.geometry.dispose();
      debrisGeos.forEach((g) => g.dispose());
    };
  }, [dimension]);

  return (
    <div
      onClick={onClick}
      style={{ width: dimension, height: dimension }}
      className={`relative select-none flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform duration-200 hover:scale-[1.02] ${className}`}
    >
      {/* Soft circular ambient vignette behind the orb so the golden wireframe and particles glow vividly */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(15, 23, 42, 0.75) 0%, rgba(15, 23, 42, 0.45) 50%, transparent 72%)',
          filter: 'blur(10px)'
        }}
      />

      {/* Three.js Canvas Container */}
      <div
        ref={mountRef}
        style={{ width: dimension, height: dimension }}
        className="relative z-10 block pointer-events-auto drop-shadow-[0_0_30px_rgba(255,140,0,0.4)]"
      />
    </div>
  );
};

export default ZoelUltronHologram;
