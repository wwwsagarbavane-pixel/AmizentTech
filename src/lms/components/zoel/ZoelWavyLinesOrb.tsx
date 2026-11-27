import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ZoelWavyLinesOrbProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  className?: string;
  onClick?: () => void;
}

export const ZoelWavyLinesOrb: React.FC<ZoelWavyLinesOrbProps> = ({
  size = 'md',
  status = 'idle',
  className = '',
  onClick
}) => {
  const [viewMode, setViewMode] = useState<'sketchfab' | 'native'>('sketchfab');
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const mountRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef(status);
  statusRef.current = status;

  const dimension =
    size === 'sm'
      ? { w: 260, h: 260, class: 'w-[260px] h-[260px]' }
      : size === 'md'
        ? { w: 340, h: 340, class: 'w-[340px] h-[340px]' }
        : size === 'lg'
          ? { w: 420, h: 420, class: 'w-[420px] h-[420px]' }
          : { w: 500, h: 500, class: 'w-[500px] h-[500px]' };

  // Sketchfab Embed URL with parameters for clean, seamless embedding
  // autostart=1: play immediately
  // transparent=1: transparent backdrop
  // ui_controls=0, ui_infos=0, ui_watermark=0, ui_stop=0: minimal clean look
  const sketchfabEmbedUrl =
    'https://sketchfab.com/models/d4f0692c13d748c78426be370c734df8/embed?autostart=1&transparent=1&ui_controls=0&ui_infos=0&ui_watermark=0&ui_stop=0&ui_theme=dark&scrollwheel=0';

  // --------------------------------------------------------------------------
  // NATIVE THREE.JS PROCEDURAL WAVY LINES ENGINE (INSTANT & OFFLINE-READY)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (viewMode !== 'native') return;

    const container = mountRef.current;
    if (!container) return;

    const width = dimension.w;
    const height = dimension.h;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const waveGroup = new THREE.Group();
    scene.add(waveGroup);

    // Procedural glowing particle / wave lines
    const RING_COUNT = 36;
    const POINTS_PER_RING = 180;
    const lines: THREE.Line[] = [];
    const baseGeometries: { pts: THREE.Vector3[]; r: number; lat: number; freq: number; phase: number }[] = [];

    const C_CYAN = 0x00f0ff;
    const C_BLUE = 0x0077ff;
    const C_WHITE = 0xffffff;

    for (let rIdx = 0; rIdx < RING_COUNT; rIdx++) {
      const t = rIdx / (RING_COUNT - 1);
      const lat = (t - 0.5) * Math.PI * 0.92;
      const baseR = 1.85 * Math.cos(lat);
      const baseY = 1.85 * Math.sin(lat);

      const pts: THREE.Vector3[] = [];
      const freq = 3 + (rIdx % 5) * 2;
      const phase = rIdx * 0.35;

      for (let p = 0; p <= POINTS_PER_RING; p++) {
        const theta = (p / POINTS_PER_RING) * Math.PI * 2;
        const wave = Math.sin(theta * freq + phase) * 0.08;
        const radius = Math.max(0.01, baseR + wave);
        pts.push(new THREE.Vector3(Math.cos(theta) * radius, baseY, Math.sin(theta) * radius));
      }

      baseGeometries.push({ pts, r: baseR, lat, freq, phase });

      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const color = rIdx % 3 === 0 ? C_WHITE : rIdx % 2 === 0 ? C_CYAN : C_BLUE;
      const opacity = rIdx % 3 === 0 ? 0.85 : 0.45 + (rIdx / RING_COUNT) * 0.35;

      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      const line = new THREE.Line(geo, mat);
      waveGroup.add(line);
      lines.push(line);
    }

    // Add glowing core sphere in the center
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });
    const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 32), coreMat);
    waveGroup.add(coreMesh);

    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const currentStatus = statusRef.current;

      let speedMult = 1.0;
      let waveAmp = 0.12;

      if (currentStatus === 'thinking') {
        speedMult = 2.4;
        waveAmp = 0.22;
      } else if (currentStatus === 'speaking') {
        speedMult = 1.7;
        waveAmp = 0.18 + Math.abs(Math.sin(time * 6)) * 0.12;
      } else if (currentStatus === 'listening') {
        speedMult = 1.2;
        waveAmp = 0.14;
      }

      waveGroup.rotation.y += 0.003 * speedMult;
      waveGroup.rotation.x = Math.sin(time * 0.3) * 0.15;

      // Update undulating waves
      lines.forEach((line, i) => {
        const bg = baseGeometries[i];
        const positions = (line.geometry.attributes.position as THREE.BufferAttribute);
        const posArray = positions.array as Float32Array;

        for (let p = 0; p <= POINTS_PER_RING; p++) {
          const theta = (p / POINTS_PER_RING) * Math.PI * 2;
          const wave1 = Math.sin(theta * bg.freq + bg.phase + time * 2.5 * speedMult) * waveAmp;
          const wave2 = Math.cos(theta * 2 + time * 1.5) * (waveAmp * 0.5);
          const currentR = Math.max(0.01, bg.r + wave1 + wave2);
          const curY = 1.85 * Math.sin(bg.lat) + Math.sin(theta * 3 + time * 3) * (waveAmp * 0.4);

          posArray[p * 3] = Math.cos(theta) * currentR;
          posArray[p * 3 + 1] = curY;
          posArray[p * 3 + 2] = Math.sin(theta) * currentR;
        }

        positions.needsUpdate = true;
      });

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
  }, [viewMode, dimension]);

  return (
    <div
      onClick={onClick}
      className={`relative select-none flex flex-col items-center justify-center ${dimension.class} mx-auto ${className}`}
      style={{ width: dimension.w, height: dimension.h }}
    >
      {/* Soft Ambient Radial Backdrop Aura */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none blur-2xl opacity-35 transition-all duration-700"
        style={{
          background:
            status === 'thinking'
              ? 'radial-gradient(circle, rgba(139, 92, 246, 0.45) 0%, rgba(6, 182, 212, 0.2) 50%, transparent 75%)'
              : status === 'speaking'
                ? 'radial-gradient(circle, rgba(0, 240, 255, 0.5) 0%, rgba(0, 119, 255, 0.25) 50%, transparent 75%)'
                : 'radial-gradient(circle, rgba(56, 189, 248, 0.35) 0%, rgba(30, 64, 175, 0.15) 50%, transparent 75%)'
        }}
      />

      {/* VIEW MODE 1: SKETCHFAB 3D EMBED ("Wavy lines effect" by tamminen) */}
      {viewMode === 'sketchfab' ? (
        <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden border border-sky-400/20 bg-slate-950/40 backdrop-blur-sm shadow-xl flex items-center justify-center">
          {/* Loading indicator while Sketchfab initializes */}
          {!isIframeLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sky-400 font-mono text-xs z-0 pointer-events-none">
              <span className="w-6 h-6 border-2 border-sky-400 border-t-transparent rounded-full animate-spin" />
              <span>INITIALIZING WAVY LINES 3D...</span>
            </div>
          )}

          <iframe
            title="Wavy lines effect by tamminen"
            src={sketchfabEmbedUrl}
            frameBorder="0"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            allowFullScreen
            onLoad={() => setIsIframeLoaded(true)}
            className="w-full h-full border-0 rounded-2xl relative z-10 pointer-events-auto"
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      ) : (
        /* VIEW MODE 2: NATIVE THREE.JS WAVY LINES ENGINE */
        <div
          ref={mountRef}
          className="relative z-10 w-full h-full flex items-center justify-center cursor-pointer pointer-events-auto"
          title="Interactive Three.js Wavy Lines"
        />
      )}

      {/* Floating Mode Switcher Badge */}
      <div className="absolute -bottom-6 left-0 right-0 flex items-center justify-center gap-2 z-20">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setViewMode((prev) => (prev === 'sketchfab' ? 'native' : 'sketchfab'));
          }}
          className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold border backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-md bg-sky-950/60 text-sky-300 border-sky-400/40 hover:bg-sky-900/70"
          title="Toggle between Sketchfab 3D Embed and Native Three.js Wavy Lines"
        >
          {viewMode === 'sketchfab' ? 'SOURCE: SKETCHFAB 3D' : 'SOURCE: NATIVE THREE.JS'}
        </button>

        {viewMode === 'sketchfab' && (
          <a
            href="https://sketchfab.com/3d-models/wavy-lines-effect-d4f0692c13d748c78426be370c734df8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-mono text-sky-400/70 hover:text-sky-300 underline"
            onClick={(e) => e.stopPropagation()}
          >
            model by tamminen ↗
          </a>
        )}
      </div>
    </div>
  );
};

export default ZoelWavyLinesOrb;
