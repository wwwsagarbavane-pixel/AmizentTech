import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Orb } from '../../../components/ui/orb';

export type OrbTheme = 'blue' | 'amber';
export type OrbDisplayMode = 'ultron' | 'fluid';

export interface ZoelUltronParticleOrbProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  defaultTheme?: OrbTheme;
  className?: string;
  showHUD?: boolean;
  onClick?: () => void;
}

export const ZoelUltronParticleOrb: React.FC<ZoelUltronParticleOrbProps> = ({
  size = 'md',
  status = 'idle',
  defaultTheme = 'blue',
  className = '',
  showHUD = true,
  onClick
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<OrbTheme>(defaultTheme);
  const [displayMode, setDisplayMode] = useState<OrbDisplayMode>('ultron');
  const statusRef = useRef(status);
  statusRef.current = status;
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const dimension =
    size === 'sm'
      ? 230
      : size === 'md'
        ? 320
        : size === 'lg'
          ? 400
          : 480;

  // Sync theme changes with Three.js scene
  const palette = theme === 'blue'
    ? {
        hot: 0xffffff,
        bright: 0x38bdf8,
        mid: 0x2563eb,
        dim: 0x1d4ed8,
        faint: 0x0f275c,
        glowCenter: 'rgba(255, 255, 255, 1)',
        glowMid: 'rgba(56, 189, 248, 0.85)',
        glowEdge: 'rgba(37, 99, 235, 0.35)',
        hudColor: '#38bdf8',
        hudBg: 'rgba(14, 165, 233, 0.1)',
        hudBorder: 'rgba(56, 189, 248, 0.4)'
      }
    : {
        hot: 0xfff4cc,
        bright: 0xffaa30,
        mid: 0xdd7700,
        dim: 0x994400,
        faint: 0x552200,
        glowCenter: 'rgba(255, 255, 255, 1)',
        glowMid: 'rgba(255, 170, 48, 0.9)',
        glowEdge: 'rgba(221, 119, 0, 0.4)',
        hudColor: '#ffaa30',
        hudBg: 'rgba(255, 170, 48, 0.1)',
        hudBorder: 'rgba(255, 170, 48, 0.4)'
      };

  useEffect(() => {
    if (displayMode !== 'ultron') return;

    const container = mountRef.current;
    if (!container) return;

    // 1. SCENE & CAMERA
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0.25, 5.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(dimension, dimension);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const orbRoot = new THREE.Group();
    scene.add(orbRoot);

    // Helpers
    function lineMat(color: number, opacity = 1) {
      return new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
    }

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

    // 2. LAYER 1: OUTER SPHERICAL WIREFRAME
    const outerShell = new THREE.Group();
    const R1 = 1.95;

    // Latitude rings
    for (let i = -14; i <= 14; i++) {
      const lat = (i / 14) * (Math.PI / 2) * 0.95;
      const opacity = i % 3 === 0 ? 0.42 : 0.12;
      const color = i % 3 === 0 ? palette.mid : palette.faint;
      outerShell.add(new THREE.Line(latRing(R1, lat, 72), lineMat(color, opacity)));
    }

    // Meridians
    for (let i = 0; i < 20; i++) {
      const lon = (i / 20) * Math.PI * 2;
      const isMajor = i % 5 === 0;
      outerShell.add(
        new THREE.Line(
          meridian(R1, lon, 72),
          lineMat(isMajor ? palette.mid : palette.faint, isMajor ? 0.5 : 0.09)
        )
      );
    }

    // 4 Bright Cross Meridians (Iconic Ultron Plus Cross)
    const CROSS_LINES = 14;
    const CROSS_SPREAD = 0.24;
    for (let i = 0; i < 4; i++) {
      const lon = (i / 4) * Math.PI * 2;
      for (let j = 0; j < CROSS_LINES; j++) {
        const t = (j / (CROSS_LINES - 1)) * 2 - 1;
        const offset = (t * CROSS_SPREAD) / 2;
        const falloff = 1 - Math.abs(t) * 0.7;
        const opacity = 0.8 * falloff;
        const color = Math.abs(t) < 0.3 ? palette.bright : palette.mid;
        outerShell.add(
          new THREE.Line(meridian(R1, lon + offset, 100), lineMat(color, opacity))
        );
      }
    }

    // Bright Equator Band
    const EQ_LINES = 16;
    const EQ_SPREAD = 0.3;
    for (let j = 0; j < EQ_LINES; j++) {
      const t = (j / (EQ_LINES - 1)) * 2 - 1;
      const offset = (t * EQ_SPREAD) / 2;
      const falloff = 1 - Math.abs(t) * 0.65;
      const opacity = 0.75 * falloff;
      const color = Math.abs(t) < 0.3 ? palette.bright : palette.mid;
      outerShell.add(new THREE.Line(latRing(R1, offset, 100), lineMat(color, opacity)));
    }
    orbRoot.add(outerShell);

    // 3. LAYER 2: SECONDARY COUNTER-ROTATING SHELL & PARTIAL ARCS
    const shell2 = new THREE.Group();
    const R2 = 2.06;
    for (let i = 0; i < 16; i++) {
      const lat = (Math.random() - 0.5) * Math.PI * 0.85;
      const startLon = Math.random() * Math.PI * 2;
      const arcLen = 0.35 + Math.random() * 1.1;
      const pts: THREE.Vector3[] = [];
      const segs = 36;
      const r = R2 * Math.cos(lat);
      const y = R2 * Math.sin(lat);
      for (let j = 0; j <= segs; j++) {
        const a = startLon + (j / segs) * arcLen;
        pts.push(new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)));
      }
      shell2.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          lineMat(palette.mid, 0.22 + Math.random() * 0.25)
        )
      );
    }
    orbRoot.add(shell2);

    // 4. LAYER 3: INNER CORE SPIRAL & ICOSAHEDRON
    const innerCore = new THREE.Group();
    const R3 = 0.88;
    for (let s = 0; s < 7; s++) {
      const pts: THREE.Vector3[] = [];
      const turns = 2.8 + Math.random() * 1.4;
      const segs = 150;
      const phase = (s / 7) * Math.PI * 2;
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
          lineMat(palette.bright, 0.35 + Math.random() * 0.2)
        )
      );
    }
    orbRoot.add(innerCore);

    // Innermost Icosahedron wireframe
    const icoGeo = new THREE.IcosahedronGeometry(0.24, 1);
    const icoEdges = new THREE.EdgesGeometry(icoGeo);
    const icoWireMat = lineMat(palette.hot, 0.95);
    const icoWire = new THREE.LineSegments(icoEdges, icoWireMat);
    orbRoot.add(icoWire);

    // Center Glowing Sphere Mesh
    const coreSphereMat = new THREE.MeshBasicMaterial({
      color: palette.hot,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending
    });
    const coreSphere = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), coreSphereMat);
    orbRoot.add(coreSphere);

    // Core glow sprite
    const coreCanvas = document.createElement('canvas');
    coreCanvas.width = 128;
    coreCanvas.height = 128;
    const cCtx = coreCanvas.getContext('2d')!;
    const cGrad = cCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    cGrad.addColorStop(0, palette.glowCenter);
    cGrad.addColorStop(0.22, palette.glowMid);
    cGrad.addColorStop(0.6, palette.glowEdge);
    cGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    cCtx.fillStyle = cGrad;
    cCtx.fillRect(0, 0, 128, 128);
    const coreGlowTex = new THREE.CanvasTexture(coreCanvas);

    const coronaSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coreGlowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.95
      })
    );
    coronaSprite.scale.set(1.5, 1.5, 1);
    orbRoot.add(coronaSprite);

    // 5. SWIRLING SOLAR ARC FILAMENTS (Signature vortex from photo)
    const arcCount = 1200;
    const arcPos = new Float32Array(arcCount * 3);
    const arcCol = new Float32Array(arcCount * 3);
    const cHot = new THREE.Color(palette.hot);
    const cMid = new THREE.Color(palette.mid);

    for (let i = 0; i < arcCount; i++) {
      const t = i / arcCount;
      const a = t * Math.PI * 4.2;
      const r = 0.22 + Math.pow(t, 0.7) * 1.68;
      const spread = (Math.random() - 0.5) * 0.05;

      arcPos[i * 3] = Math.cos(a) * (r + spread);
      arcPos[i * 3 + 1] = Math.sin(a) * (r * 0.88 + spread);
      arcPos[i * 3 + 2] = Math.sin(a * 2.2) * 0.32 + spread;

      const ac = new THREE.Color().lerpColors(cHot, cMid, t);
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
    orbRoot.add(arcPoints);

    // 6. DENSE 3D PARTICLE ENGINE (4,000 particles)
    const particleCount = 4000;
    const pPos = new Float32Array(particleCount * 3);
    const pCol = new Float32Array(particleCount * 3);
    const cBright = new THREE.Color(palette.bright);

    for (let i = 0; i < particleCount; i++) {
      const isDisk = i % 4 === 0;
      const r = isDisk ? 0.55 + Math.random() * 1.45 : 0.35 + Math.random() * 1.6;
      const phi = isDisk ? (Math.random() - 0.5) * 0.32 + Math.PI / 2 : Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = r * Math.cos(phi);

      const norm = (r - 0.35) / 1.6;
      const c = new THREE.Color().lerpColors(cHot, norm > 0.45 ? cMid : cBright, norm);
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));

    const particleCloud = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.046,
        vertexColors: true,
        map: coreGlowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.88,
        depthWrite: false
      })
    );
    orbRoot.add(particleCloud);

    // 7. REFINED OUTER LAYER: Smooth glowing concentric cyber rings (NO ugly spikes)
    const outerRingGroup = new THREE.Group();
    const R_OUTER_1 = 2.12;
    const R_OUTER_2 = 2.18;

    // Segmented smooth arc lines
    const SEG_COUNT = 8;
    for (let s = 0; s < SEG_COUNT; s++) {
      const startAngle = (s / SEG_COUNT) * Math.PI * 2;
      const arcLength = (Math.PI * 2 / SEG_COUNT) * 0.72;
      const pts: THREE.Vector3[] = [];
      for (let p = 0; p <= 24; p++) {
        const a = startAngle + (p / 24) * arcLength;
        pts.push(new THREE.Vector3(Math.cos(a) * R_OUTER_1, Math.sin(a) * R_OUTER_1, 0));
      }
      outerRingGroup.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          lineMat(palette.bright, 0.65)
        )
      );
    }

    // Outer thin glowing continuous ring
    const fullRingPts: THREE.Vector3[] = [];
    for (let p = 0; p <= 90; p++) {
      const a = (p / 90) * Math.PI * 2;
      fullRingPts.push(new THREE.Vector3(Math.cos(a) * R_OUTER_2, Math.sin(a) * R_OUTER_2, 0));
    }
    outerRingGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(fullRingPts),
        lineMat(palette.mid, 0.35)
      )
    );

    // Elegant delicate dash ticks (small, stylish, non-intrusive)
    const tickPositions: number[] = [];
    const tickCount = 96;
    for (let i = 0; i < tickCount; i++) {
      if (i % 2 === 0) continue; // Delicate spacing
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 12 === 0;
      const rIn = isMajor ? R_OUTER_1 - 0.05 : R_OUTER_1 - 0.025;
      tickPositions.push(Math.cos(angle) * rIn, Math.sin(angle) * rIn, 0);
      tickPositions.push(Math.cos(angle) * R_OUTER_1, Math.sin(angle) * R_OUTER_1, 0);
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
    const tickMesh = new THREE.LineSegments(tickGeo, lineMat(palette.bright, 0.5));
    outerRingGroup.add(tickMesh);
    orbRoot.add(outerRingGroup);

    // 8. ORBITING SATELLITES & DUST
    const debrisGeos = [
      new THREE.IcosahedronGeometry(0.014, 0),
      new THREE.TetrahedronGeometry(0.016, 0),
      new THREE.OctahedronGeometry(0.018, 0)
    ];
    interface DebrisData {
      orbitR: number;
      speed: number;
      tiltX: number;
      tiltZ: number;
      phase: number;
    }
    const debrisList: THREE.Mesh[] = [];
    for (let i = 0; i < 45; i++) {
      const geo = debrisGeos[i % debrisGeos.length];
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? palette.hot : palette.bright,
        transparent: true,
        opacity: 0.45 + Math.random() * 0.45,
        blending: THREE.AdditiveBlending
      });
      const mesh = new THREE.Mesh(geo, mat);
      const orbitR = 1.35 + Math.random() * 1.5;
      const speed = (0.12 + Math.random() * 0.35) * (i % 2 === 0 ? 1 : -1);
      const tiltX = (Math.random() - 0.5) * Math.PI * 0.8;
      const tiltZ = (Math.random() - 0.5) * Math.PI * 0.5;
      const phase = Math.random() * Math.PI * 2;
      mesh.userData = { orbitR, speed, tiltX, tiltZ, phase } satisfies DebrisData;
      debrisList.push(mesh);
      orbRoot.add(mesh);
    }

    // 9. SWEEPING SCAN RING
    const scanGeo = new THREE.RingGeometry(R1 - 0.01, R1 + 0.01, 72);
    const scanMat = new THREE.MeshBasicMaterial({
      color: palette.bright,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const scanRing = new THREE.Mesh(scanGeo, scanMat);
    scanRing.rotation.x = Math.PI / 2;
    orbRoot.add(scanRing);

    // 10. ANIMATION & STATUS REACTIVITY LOOP
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const currentStatus = statusRef.current;

      // Status modulation
      let speedMult = 1.0;
      let surge = 0;

      if (currentStatus === 'thinking') {
        speedMult = 2.4;
        surge = 0.3 + Math.sin(t * 8) * 0.2;
      } else if (currentStatus === 'speaking') {
        speedMult = 1.6;
        surge = 0.25 + Math.abs(Math.sin(t * 5.5)) * 0.3;
      } else if (currentStatus === 'listening') {
        speedMult = 1.25;
        surge = 0.12 + Math.sin(t * 3.5) * 0.1;
      }

      // Rotations
      outerShell.rotation.y += 0.002 * speedMult;
      shell2.rotation.y -= 0.0015 * speedMult;
      innerCore.rotation.y -= 0.006 * speedMult;
      innerCore.rotation.z += 0.0025 * speedMult;

      icoWire.rotation.x += 0.01 * speedMult;
      icoWire.rotation.y += 0.014 * speedMult;

      particleCloud.rotation.y += 0.0035 * speedMult;
      particleCloud.rotation.x = Math.sin(t * 0.35) * 0.05;

      arcPoints.rotation.z -= 0.004 * speedMult;
      outerRingGroup.rotation.z += 0.001 * speedMult;

      // Core pulsating surge
      const breathe = 1 + surge + Math.sin(t * 2) * 0.04;
      coreSphere.scale.setScalar(breathe);
      coronaSprite.scale.set(1.5 * breathe, 1.5 * breathe, 1);
      coreSphereMat.opacity = Math.min(0.7, 0.35 + surge * 0.4);

      // Orbiting debris
      debrisList.forEach((d) => {
        const u = d.userData as DebrisData;
        const a = t * u.speed * speedMult + u.phase;
        d.position.set(
          u.orbitR * Math.cos(a) * Math.cos(u.tiltX),
          u.orbitR * Math.sin(u.tiltX) * Math.sin(a * 0.8) + Math.sin(a * 0.3 + u.tiltZ) * 0.15,
          u.orbitR * Math.sin(a) * Math.cos(u.tiltZ)
        );
        d.rotation.x += 0.02;
      });

      // Sweeping scan ring
      const scanY = Math.sin(t * 0.7 * speedMult) * R1;
      scanRing.position.y = scanY;
      const scanScale = Math.sqrt(Math.max(0.01, R1 * R1 - scanY * scanY)) / R1;
      scanRing.scale.set(scanScale, scanScale, 1);
      scanMat.opacity = (0.2 + surge * 0.2) * scanScale;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
      scene.clear();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [displayMode, theme, dimension]);

  const toggleTheme = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTheme((prev) => (prev === 'blue' ? 'amber' : 'blue'));
  };

  const toggleDisplayMode = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDisplayMode((prev) => (prev === 'ultron' ? 'fluid' : 'ultron'));
  };

  return (
    <div
      onClick={onClick}
      className={`relative select-none flex flex-col items-center justify-center ${className}`}
      style={{ width: dimension, height: dimension }}
    >
      {/* 3D CANVAS VIEW */}
      {displayMode === 'ultron' ? (
        <div
          ref={mountRef}
          className="w-full h-full flex items-center justify-center cursor-pointer pointer-events-auto"
          title="Click to interact with Ultron Particle Core"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <Orb
            colors={theme === 'blue' ? ['#38BDF8', '#1E75E8'] : ['#FFAA30', '#DD7700']}
            agentState={
              status === 'speaking'
                ? 'talking'
                : status === 'listening'
                  ? 'listening'
                  : status === 'thinking'
                    ? 'thinking'
                    : null
            }
            className="w-full h-full"
          />
        </div>
      )}

      {/* SCI-FI HUD OVERLAYS (MATCHING REFERENCE IMAGE) */}
      {showHUD && (
        <>
          {/* Top telemetry bar */}
          <div
            className="absolute top-2 left-6 right-6 flex items-center justify-between text-[10px] font-mono tracking-widest pointer-events-none opacity-75"
            style={{ color: palette.hudColor }}
          >
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>ZOEL // {displayMode === 'ultron' ? 'ULTRON.CORE' : 'FLUID.ORB'}</span>
            </div>
            <div className="flex items-center gap-1">
              <span>SYS.ONLINE</span>
              <span className="opacity-50">[{status.toUpperCase()}]</span>
            </div>
          </div>

          {/* Corner brackets */}
          <div
            className="absolute top-1 left-3 w-4 h-4 border-t-2 border-l-2 pointer-events-none opacity-60"
            style={{ borderColor: palette.hudColor }}
          />
          <div
            className="absolute top-1 right-3 w-4 h-4 border-t-2 border-r-2 pointer-events-none opacity-60"
            style={{ borderColor: palette.hudColor }}
          />
          <div
            className="absolute bottom-1 left-3 w-4 h-4 border-b-2 border-l-2 pointer-events-none opacity-60"
            style={{ borderColor: palette.hudColor }}
          />
          <div
            className="absolute bottom-1 right-3 w-4 h-4 border-b-2 border-r-2 pointer-events-none opacity-60"
            style={{ borderColor: palette.hudColor }}
          />

          {/* Bottom interactive controls bar */}
          <div className="absolute -bottom-7 sm:-bottom-8 left-0 right-0 flex items-center justify-center gap-2 z-20">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold border backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-sm"
              style={{
                color: palette.hudColor,
                backgroundColor: palette.hudBg,
                borderColor: palette.hudBorder
              }}
              title="Toggle Theme: Sapphire Blue or Ultron Gold"
            >
              {theme === 'blue' ? 'SAPPHIRE BLUE' : 'ULTRON GOLD'}
            </button>

            {/* Display Mode Toggle Button */}
            <button
              type="button"
              onClick={toggleDisplayMode}
              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold border backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-sm opacity-80 hover:opacity-100"
              style={{
                color: palette.hudColor,
                backgroundColor: palette.hudBg,
                borderColor: palette.hudBorder
              }}
              title="Switch between 3D Holographic Particle Core & ElevenLabs Audio Reactive Orb"
            >
              {displayMode === 'ultron' ? 'MODE: 3D CORE' : 'MODE: FLUID ORB'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ZoelUltronParticleOrb;
