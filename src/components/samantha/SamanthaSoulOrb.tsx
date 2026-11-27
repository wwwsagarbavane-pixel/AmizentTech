import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type SamanthaState = 'LISTENING' | 'THINKING' | 'SPEAKING' | 'IDLE';

export interface SamanthaSoulOrbProps {
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  colorPalette?: 'samantha' | 'sapphire' | 'cyber';
  className?: string;
  onClick?: () => void;
}

// -------------------------------------------------------------
// SMOOTHED VALUE HELPER
// -------------------------------------------------------------
class SmoothedValue {
  value: number;
  target: number;
  constructor(initial: number) {
    this.value = initial;
    this.target = initial;
  }
  update(delta: number, speed = 10): number {
    this.value = THREE.MathUtils.lerp(this.value, this.target, delta * speed);
    return this.value;
  }
  set(target: number) {
    this.target = target;
  }
}

// -------------------------------------------------------------
// SHADERS (EXACT FROM SAMANTHA UI)
// -------------------------------------------------------------
const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uAmplitude;
uniform float uNoiseFrequency;
uniform float uNoiseAmplitude;
uniform float uShapeMorph; // 0.0 = Blob, 1.0 = Liquid Silk

varying vec3 vNormal;
varying vec3 vPosition;
varying float vPattern;
varying vec3 vViewPosition;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

void main() {
  vNormal = normalMatrix * normal;
  vViewPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;

  float noise = snoise(position * uNoiseFrequency + uTime * 0.2);
  vPattern = noise;

  // 1. BLOB LOGIC (Thinking/Idle)
  float baseDisplacement = noise * uNoiseAmplitude;

  float speechNoise1 = snoise(position * 3.0 + uTime * 6.0);
  float speechNoise2 = snoise(position * 1.5 + uTime * 4.0);
  float speechNoise3 = snoise(position * 5.0 + uTime * 8.0);
  float speechNoise4 = snoise(position * 0.8 + uTime * 2.0);

  float blobSpeechDisplacement = uAmplitude * 1.1 * (
    speechNoise1 * 0.35 +
    speechNoise2 * 0.25 +
    speechNoise3 * 0.15 +
    speechNoise4 * 0.25
  );

  float totalBlobDisplacement = baseDisplacement + blobSpeechDisplacement;

  // 2. LIQUID SILK LOGIC (Speaking)
  vec3 warp = position + vec3(sin(uTime), cos(uTime), 0.0) * 0.5;
  float flow = snoise(warp * 1.5);
  float ripples = sin(position.y * 10.0 + uTime * 5.0 + flow * 2.0);

  float tips = smoothstep(0.0, 0.8, flow);
  float silkDisplacement = (flow * 0.1) + (uAmplitude * tips * 0.3) + (uAmplitude * ripples * 0.02);

  // 3. BLEND
  float finalDisplacement = mix(totalBlobDisplacement, silkDisplacement, uShapeMorph);
  vec3 newPosition = position + normal * finalDisplacement;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform float uEmissiveIntensity;
uniform float uFresnelPower;

varying vec3 vNormal;
varying vec3 vViewPosition;
varying float vPattern;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 viewDir = normalize(-vViewPosition);

  // Fresnel
  float fresnel = pow(1.0 - abs(dot(viewDir, normal)), uFresnelPower);

  // Mix colors
  vec3 color = mix(uColorPrimary, uColorSecondary, vPattern * 0.5 + 0.5);
  color = mix(color, uColorSecondary, fresnel);

  // Emissive glow centered on fresnel/pattern
  vec3 emissive = uColorSecondary * uEmissiveIntensity * (fresnel + vPattern * 0.2);

  gl_FragColor = vec4(color + emissive, 1.0);
}
`;

// -------------------------------------------------------------
// INTERNAL 3D SOUL ORB COMPONENT
// -------------------------------------------------------------
interface SoulOrbInnerProps {
  state: SamanthaState;
  amplitude: number;
  palette: 'samantha' | 'sapphire' | 'cyber';
}

function SoulOrbInner({ state, amplitude, palette }: SoulOrbInnerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  const stateRef = useRef(state);
  stateRef.current = state;
  const ampRef = useRef(amplitude);
  ampRef.current = amplitude;

  // Color config palettes
  const colorConfigs = useMemo(() => {
    if (palette === 'sapphire') {
      return {
        LISTENING: {
          primary: new THREE.Color('#38bdf8'),
          secondary: new THREE.Color('#0284c7'),
          noiseFrequency: 0.85,
          noiseAmplitude: 0.15,
          emissiveIntensity: 0.35,
          fresnelPower: 2.5,
          scale: 1.05
        },
        THINKING: {
          primary: new THREE.Color('#818cf8'),
          secondary: new THREE.Color('#06b6d4'),
          noiseFrequency: 2.1,
          noiseAmplitude: 0.14,
          emissiveIntensity: 0.7,
          fresnelPower: 3.8,
          scale: 0.98
        },
        SPEAKING: {
          primary: new THREE.Color('#00f0ff'),
          secondary: new THREE.Color('#1e40af'),
          noiseFrequency: 1.3,
          noiseAmplitude: 0.22,
          emissiveIntensity: 0.6,
          fresnelPower: 2.2,
          scale: 1.1
        }
      };
    }

    if (palette === 'cyber') {
      return {
        LISTENING: {
          primary: new THREE.Color('#34d399'),
          secondary: new THREE.Color('#059669'),
          noiseFrequency: 0.85,
          noiseAmplitude: 0.14,
          emissiveIntensity: 0.35,
          fresnelPower: 2.5,
          scale: 1.05
        },
        THINKING: {
          primary: new THREE.Color('#f59e0b'),
          secondary: new THREE.Color('#10b981'),
          noiseFrequency: 2.2,
          noiseAmplitude: 0.15,
          emissiveIntensity: 0.75,
          fresnelPower: 3.5,
          scale: 0.98
        },
        SPEAKING: {
          primary: new THREE.Color('#10b981'),
          secondary: new THREE.Color('#064e3b'),
          noiseFrequency: 1.3,
          noiseAmplitude: 0.22,
          emissiveIntensity: 0.65,
          fresnelPower: 2.2,
          scale: 1.1
        }
      };
    }

    // Default: Original Warm Peach / Samantha palette
    return {
      LISTENING: {
        primary: new THREE.Color('#E8A87C'),
        secondary: new THREE.Color('#E8A87C'),
        noiseFrequency: 0.8,
        noiseAmplitude: 0.15,
        emissiveIntensity: 0.3,
        fresnelPower: 2.5,
        scale: 1.05
      },
      THINKING: {
        primary: new THREE.Color('#8B5CF6'),
        secondary: new THREE.Color('#06B6D4'),
        noiseFrequency: 2.0,
        noiseAmplitude: 0.12,
        emissiveIntensity: 0.65,
        fresnelPower: 4.0,
        scale: 0.98
      },
      SPEAKING: {
        primary: new THREE.Color('#E8A87C'),
        secondary: new THREE.Color('#F67280'),
        noiseFrequency: 1.25,
        noiseAmplitude: 0.2,
        emissiveIntensity: 0.55,
        fresnelPower: 2.0,
        scale: 1.1
      }
    };
  }, [palette]);

  // Shader material
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: 0 },
        uNoiseFrequency: { value: 0.8 },
        uNoiseAmplitude: { value: 0.15 },
        uColorPrimary: { value: new THREE.Color('#E8A87C') },
        uColorSecondary: { value: new THREE.Color('#E8A87C') },
        uEmissiveIntensity: { value: 0.3 },
        uFresnelPower: { value: 2.5 },
        uShapeMorph: { value: 0.0 }
      },
      transparent: false,
      side: THREE.FrontSide
    });
  }, []);

  // Smoothed transition values
  const smoothedValues = useMemo(
    () => ({
      amplitude: new SmoothedValue(0),
      noiseFrequency: new SmoothedValue(0.8),
      noiseAmplitude: new SmoothedValue(0.15),
      emissiveIntensity: new SmoothedValue(0.3),
      fresnelPower: new SmoothedValue(2.5),
      scale: new SmoothedValue(1.0),
      positionY: new SmoothedValue(0),
      positionZ: new SmoothedValue(0),
      rotationX: new SmoothedValue(0),
      rotationY: new SmoothedValue(0),
      colorPrimaryR: new SmoothedValue(0.91),
      colorPrimaryG: new SmoothedValue(0.66),
      colorPrimaryB: new SmoothedValue(0.49),
      colorSecondaryR: new SmoothedValue(0.91),
      colorSecondaryG: new SmoothedValue(0.66),
      colorSecondaryB: new SmoothedValue(0.49),
      pulseIntensity: new SmoothedValue(0),
      shapeMorph: new SmoothedValue(0.0)
    }),
    []
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const currentState = stateRef.current;
    const currentAmp = ampRef.current;

    timeRef.current += delta;
    material.uniforms.uTime.value = timeRef.current;

    const normalizedState =
      currentState === 'IDLE' ? 'LISTENING' : currentState;
    const config =
      colorConfigs[normalizedState] || colorConfigs.LISTENING;

    smoothedValues.noiseFrequency.set(config.noiseFrequency);
    smoothedValues.fresnelPower.set(config.fresnelPower);

    smoothedValues.colorPrimaryR.set(config.primary.r);
    smoothedValues.colorPrimaryG.set(config.primary.g);
    smoothedValues.colorPrimaryB.set(config.primary.b);
    smoothedValues.colorSecondaryR.set(config.secondary.r);
    smoothedValues.colorSecondaryG.set(config.secondary.g);
    smoothedValues.colorSecondaryB.set(config.secondary.b);

    let targetPosY = 0;
    let targetPosZ = 0;
    let targetScale = config.scale;
    let targetPulseIntensity = 0;
    let targetShapeMorph = 0.0;

    if (normalizedState === 'LISTENING') {
      targetPosY += Math.sin(timeRef.current * 0.4) * 0.05;
      targetScale += Math.sin(timeRef.current * 1.05) * 0.03;
      targetShapeMorph = 0.0;
      smoothedValues.emissiveIntensity.set(config.emissiveIntensity);
      smoothedValues.noiseAmplitude.set(config.noiseAmplitude);
      smoothedValues.amplitude.set(0.02);
    } else if (normalizedState === 'SPEAKING') {
      targetScale = 1.0 + currentAmp * 0.15;
      targetShapeMorph = 1.0; // Morph to Liquid Silk!

      const wobble = currentAmp * 0.12;
      targetPosY += Math.cos(timeRef.current * 5.5) * wobble;
      targetPosZ += Math.sin(timeRef.current * 6.0) * wobble * 0.5;

      smoothedValues.noiseAmplitude.set(config.noiseAmplitude + currentAmp * 0.22);
      smoothedValues.amplitude.set(currentAmp * 0.4);
      smoothedValues.emissiveIntensity.set(config.emissiveIntensity + currentAmp * 0.35);
      smoothedValues.noiseFrequency.set(config.noiseFrequency + currentAmp * 0.2);
    } else if (normalizedState === 'THINKING') {
      targetShapeMorph = 0.0;
      const breath = Math.sin(timeRef.current * 3.5);
      targetScale = config.scale + breath * 0.06;

      const undulating = Math.sin(timeRef.current * 2.5) * 0.5 + 0.5;
      smoothedValues.noiseAmplitude.set(
        THREE.MathUtils.lerp(config.noiseAmplitude, config.noiseAmplitude * 2.0, undulating)
      );

      targetPulseIntensity = 1.0;
      smoothedValues.emissiveIntensity.set(config.emissiveIntensity);
      smoothedValues.amplitude.set(0.05);
    }

    smoothedValues.shapeMorph.set(targetShapeMorph);
    smoothedValues.pulseIntensity.set(targetPulseIntensity);
    smoothedValues.positionY.set(targetPosY);
    smoothedValues.positionZ.set(targetPosZ);
    smoothedValues.scale.set(targetScale);

    const slowSpeed = 0.6;
    material.uniforms.uAmplitude.value = smoothedValues.amplitude.update(delta, 50);
    material.uniforms.uNoiseFrequency.value = smoothedValues.noiseFrequency.update(delta, slowSpeed);
    material.uniforms.uNoiseAmplitude.value = smoothedValues.noiseAmplitude.update(delta, slowSpeed);

    const currentEmissiveBase = smoothedValues.emissiveIntensity.update(delta, slowSpeed);
    const currentPulseIntensity = smoothedValues.pulseIntensity.update(delta, slowSpeed);
    const pulse = Math.sin(timeRef.current * 12.56);
    material.uniforms.uEmissiveIntensity.value =
      currentEmissiveBase + pulse * 0.25 * currentPulseIntensity;

    material.uniforms.uShapeMorph.value = smoothedValues.shapeMorph.update(delta, 1.2);
    material.uniforms.uFresnelPower.value = smoothedValues.fresnelPower.update(delta, slowSpeed);

    material.uniforms.uColorPrimary.value.r = smoothedValues.colorPrimaryR.update(delta, 0.6);
    material.uniforms.uColorPrimary.value.g = smoothedValues.colorPrimaryG.update(delta, 0.6);
    material.uniforms.uColorPrimary.value.b = smoothedValues.colorPrimaryB.update(delta, 0.6);
    material.uniforms.uColorSecondary.value.r = smoothedValues.colorSecondaryR.update(delta, 0.6);
    material.uniforms.uColorSecondary.value.g = smoothedValues.colorSecondaryG.update(delta, 0.6);
    material.uniforms.uColorSecondary.value.b = smoothedValues.colorSecondaryB.update(delta, 0.6);

    meshRef.current.position.y = smoothedValues.positionY.update(delta, 3);
    meshRef.current.position.z = smoothedValues.positionZ.update(delta, 3);

    const currentScale = smoothedValues.scale.update(delta, 40);
    meshRef.current.scale.setScalar(currentScale);

    smoothedValues.rotationX.value += delta * 0.005;
    smoothedValues.rotationY.value += delta * 0.012;
    meshRef.current.rotation.x = smoothedValues.rotationX.value;
    meshRef.current.rotation.y = smoothedValues.rotationY.value;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.35, 128, 128]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

// -------------------------------------------------------------
// EXPORTED CONTAINER COMPONENT
// -------------------------------------------------------------
export const SamanthaSoulOrb: React.FC<SamanthaSoulOrbProps> = ({
  status = 'idle',
  size = 'md',
  colorPalette = 'samantha',
  className = '',
  onClick
}) => {
  const [activePalette, setActivePalette] = useState<'samantha' | 'sapphire' | 'cyber'>(colorPalette);
  const [simulatedAmp, setSimulatedAmp] = useState(0.3);

  // Map incoming AI status to SamanthaState
  const mappedState: SamanthaState =
    status === 'speaking'
      ? 'SPEAKING'
      : status === 'listening'
        ? 'LISTENING'
        : status === 'thinking'
          ? 'THINKING'
          : 'IDLE';

  // Audio wave simulation when speaking
  useEffect(() => {
    if (status !== 'speaking') {
      setSimulatedAmp(0.15);
      return;
    }

    const interval = setInterval(() => {
      // Natural voice amplitude flutter
      const amp = 0.4 + Math.random() * 0.55;
      setSimulatedAmp(amp);
    }, 120);

    return () => clearInterval(interval);
  }, [status]);

  const dimension =
    size === 'sm'
      ? 'w-48 h-48'
      : size === 'md'
        ? 'w-64 h-64 sm:w-72 sm:h-72'
        : size === 'lg'
          ? 'w-80 h-80 sm:w-96 sm:h-96'
          : 'w-[420px] h-[420px]';

  const togglePalette = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePalette((prev) =>
      prev === 'samantha' ? 'sapphire' : prev === 'sapphire' ? 'cyber' : 'samantha'
    );
  };

  return (
    <div
      onClick={onClick}
      className={`relative ${dimension} mx-auto flex items-center justify-center select-none cursor-pointer ${className}`}
      title="Samantha Soul Orb - Click to cycle theme"
    >
      {/* Background Soft Glow */}
      <div
        className="absolute inset-4 rounded-full pointer-events-none transition-all duration-700 blur-2xl opacity-40"
        style={{
          backgroundColor:
            activePalette === 'samantha'
              ? status === 'thinking'
                ? '#8B5CF6'
                : '#E8A87C'
              : activePalette === 'sapphire'
                ? '#0ea5e9'
                : '#10b981'
        }}
      />

      {/* React Three Fiber Canvas */}
      <div className="relative z-10 w-full h-full">
        <Canvas
          camera={{ position: [0, 0, 4.8], fov: 45 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
          }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.2} />
          <pointLight position={[-10, -5, -10]} intensity={0.6} color="#444" />

          <SoulOrbInner
            state={mappedState}
            amplitude={simulatedAmp}
            palette={activePalette}
          />
        </Canvas>
      </div>

      {/* Palette switch button badge */}
      <button
        type="button"
        onClick={togglePalette}
        className="absolute -bottom-2 z-20 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold border backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-sm opacity-75 hover:opacity-100"
        style={{
          color:
            activePalette === 'samantha'
              ? '#E8A87C'
              : activePalette === 'sapphire'
                ? '#38bdf8'
                : '#34d399',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderColor:
            activePalette === 'samantha'
              ? 'rgba(232, 168, 124, 0.4)'
              : activePalette === 'sapphire'
                ? 'rgba(56, 189, 248, 0.4)'
                : 'rgba(52, 211, 153, 0.4)'
        }}
        title="Cycle theme: Samantha Rose-Gold / Sapphire Blue / Cyber Green"
      >
        {activePalette === 'samantha'
          ? 'SAMANTHA (PEACH)'
          : activePalette === 'sapphire'
            ? 'SAPPHIRE (BLUE)'
            : 'CYBER (GREEN)'}
      </button>
    </div>
  );
};

export default SamanthaSoulOrb;
