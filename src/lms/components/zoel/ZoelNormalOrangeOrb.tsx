import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface ZoelNormalOrangeOrbProps {
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  size?: 'sm' | 'md' | 'lg' | 'xl';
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
// GLSL SHADERS: 3D ORGANIC FLUID SILK MESH
// -------------------------------------------------------------
const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uAmplitude;
uniform float uNoiseFrequency;
uniform float uNoiseAmplitude;
uniform float uShapeMorph; // 0.0 = Smooth Blob, 1.0 = Liquid Silk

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
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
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

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

void main() {
  vNormal = normalMatrix * normal;
  vViewPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;

  float noise = snoise(position * uNoiseFrequency + uTime * 0.22);
  vPattern = noise;

  // 1. Organic Blob displacement
  float baseDisplacement = noise * uNoiseAmplitude;

  float speechNoise1 = snoise(position * 3.0 + uTime * 5.5);
  float speechNoise2 = snoise(position * 1.5 + uTime * 3.8);
  float speechNoise3 = snoise(position * 4.5 + uTime * 7.5);
  float speechNoise4 = snoise(position * 0.8 + uTime * 2.0);

  float blobSpeechDisplacement = uAmplitude * 1.1 * (
    speechNoise1 * 0.35 +
    speechNoise2 * 0.25 +
    speechNoise3 * 0.15 +
    speechNoise4 * 0.25
  );

  float totalBlobDisplacement = baseDisplacement + blobSpeechDisplacement;

  // 2. Liquid Silk displacement
  vec3 warp = position + vec3(sin(uTime * 0.9), cos(uTime * 0.9), 0.0) * 0.5;
  float flow = snoise(warp * 1.4);
  float ripples = sin(position.y * 9.5 + uTime * 4.8 + flow * 2.0);
  float tips = smoothstep(0.0, 0.8, flow);
  float silkDisplacement = (flow * 0.1) + (uAmplitude * tips * 0.3) + (uAmplitude * ripples * 0.02);

  // 3. Blend shape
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

  // Smooth Fresnel rim light
  float fresnel = pow(1.0 - abs(dot(viewDir, normal)), uFresnelPower);

  // Mix warm vibrant orange hues
  vec3 color = mix(uColorPrimary, uColorSecondary, vPattern * 0.5 + 0.5);
  color = mix(color, uColorSecondary, fresnel * 0.85);

  // Golden incandescent emissive glow
  vec3 emissive = uColorSecondary * uEmissiveIntensity * (fresnel + vPattern * 0.25);

  gl_FragColor = vec4(color + emissive, 1.0);
}
`;

// -------------------------------------------------------------
// INTERNAL 3D ORB SCENE
// -------------------------------------------------------------
interface OrangeOrbInnerProps {
  status: 'idle' | 'listening' | 'thinking' | 'speaking';
  amplitude: number;
}

function OrangeOrbInner({ status, amplitude }: OrangeOrbInnerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const statusRef = useRef(status);
  statusRef.current = status;
  const ampRef = useRef(amplitude);
  ampRef.current = amplitude;

  // Normal Orange color states
  const colorConfigs = useMemo(() => {
    return {
      idle: {
        primary: new THREE.Color('#FF6B00'), // Vibrant warm orange
        secondary: new THREE.Color('#FFA726'), // Radiant golden amber
        noiseFrequency: 0.82,
        noiseAmplitude: 0.14,
        emissiveIntensity: 0.45,
        fresnelPower: 2.4,
        scale: 1.0
      },
      listening: {
        primary: new THREE.Color('#FF7A00'),
        secondary: new THREE.Color('#FFB300'),
        noiseFrequency: 0.9,
        noiseAmplitude: 0.16,
        emissiveIntensity: 0.55,
        fresnelPower: 2.2,
        scale: 1.05
      },
      thinking: {
        primary: new THREE.Color('#FF3D00'), // Fiery orange surge
        secondary: new THREE.Color('#FF9100'),
        noiseFrequency: 2.1,
        noiseAmplitude: 0.15,
        emissiveIntensity: 0.75,
        fresnelPower: 3.6,
        scale: 0.98
      },
      speaking: {
        primary: new THREE.Color('#FF5722'),
        secondary: new THREE.Color('#FFC107'), // Amber-gold liquid silk
        noiseFrequency: 1.3,
        noiseAmplitude: 0.22,
        emissiveIntensity: 0.65,
        fresnelPower: 2.0,
        scale: 1.08
      }
    };
  }, []);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: 0 },
        uNoiseFrequency: { value: 0.82 },
        uNoiseAmplitude: { value: 0.14 },
        uColorPrimary: { value: new THREE.Color('#FF6B00') },
        uColorSecondary: { value: new THREE.Color('#FFA726') },
        uEmissiveIntensity: { value: 0.45 },
        uFresnelPower: { value: 2.4 },
        uShapeMorph: { value: 0.0 }
      },
      transparent: false,
      side: THREE.FrontSide
    });
  }, []);

  const smoothedValues = useMemo(
    () => ({
      amplitude: new SmoothedValue(0),
      noiseFrequency: new SmoothedValue(0.82),
      noiseAmplitude: new SmoothedValue(0.14),
      emissiveIntensity: new SmoothedValue(0.45),
      fresnelPower: new SmoothedValue(2.4),
      scale: new SmoothedValue(1.0),
      positionY: new SmoothedValue(0),
      positionZ: new SmoothedValue(0),
      rotationX: new SmoothedValue(0),
      rotationY: new SmoothedValue(0),
      colorPrimaryR: new SmoothedValue(1.0),
      colorPrimaryG: new SmoothedValue(0.42),
      colorPrimaryB: new SmoothedValue(0.0),
      colorSecondaryR: new SmoothedValue(1.0),
      colorSecondaryG: new SmoothedValue(0.65),
      colorSecondaryB: new SmoothedValue(0.15),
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

    const currentStatus = statusRef.current;
    const currentAmp = ampRef.current;

    timeRef.current += delta;
    material.uniforms.uTime.value = timeRef.current;

    const config = colorConfigs[currentStatus] || colorConfigs.idle;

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

    if (currentStatus === 'idle') {
      targetPosY += Math.sin(timeRef.current * 0.6) * 0.04;
      targetScale += Math.sin(timeRef.current * 1.2) * 0.025;
      smoothedValues.emissiveIntensity.set(config.emissiveIntensity);
      smoothedValues.noiseAmplitude.set(config.noiseAmplitude);
      smoothedValues.amplitude.set(0.015);
    } else if (currentStatus === 'listening') {
      targetPosY += Math.sin(timeRef.current * 0.8) * 0.06;
      targetScale += Math.sin(timeRef.current * 1.8) * 0.04;
      smoothedValues.emissiveIntensity.set(config.emissiveIntensity);
      smoothedValues.noiseAmplitude.set(config.noiseAmplitude);
      smoothedValues.amplitude.set(0.03);
    } else if (currentStatus === 'speaking') {
      targetScale = 1.02 + currentAmp * 0.16;
      targetShapeMorph = 1.0; // Morph to Liquid Silk!
      const wobble = currentAmp * 0.12;
      targetPosY += Math.cos(timeRef.current * 5.5) * wobble;
      targetPosZ += Math.sin(timeRef.current * 6.0) * wobble * 0.5;

      smoothedValues.noiseAmplitude.set(config.noiseAmplitude + currentAmp * 0.22);
      smoothedValues.amplitude.set(currentAmp * 0.42);
      smoothedValues.emissiveIntensity.set(config.emissiveIntensity + currentAmp * 0.35);
      smoothedValues.noiseFrequency.set(config.noiseFrequency + currentAmp * 0.2);
    } else if (currentStatus === 'thinking') {
      const breath = Math.sin(timeRef.current * 3.8);
      targetScale = config.scale + breath * 0.07;
      targetPulseIntensity = 1.0;
      smoothedValues.emissiveIntensity.set(config.emissiveIntensity);
      smoothedValues.amplitude.set(0.06);
    }

    smoothedValues.shapeMorph.set(targetShapeMorph);
    smoothedValues.pulseIntensity.set(targetPulseIntensity);
    smoothedValues.positionY.set(targetPosY);
    smoothedValues.positionZ.set(targetPosZ);
    smoothedValues.scale.set(targetScale);

    const lerpSpeed = 0.8;
    material.uniforms.uAmplitude.value = smoothedValues.amplitude.update(delta, 45);
    material.uniforms.uNoiseFrequency.value = smoothedValues.noiseFrequency.update(delta, lerpSpeed);
    material.uniforms.uNoiseAmplitude.value = smoothedValues.noiseAmplitude.update(delta, lerpSpeed);

    const currentEmissiveBase = smoothedValues.emissiveIntensity.update(delta, lerpSpeed);
    const currentPulseIntensity = smoothedValues.pulseIntensity.update(delta, lerpSpeed);
    const pulse = Math.sin(timeRef.current * 12.0);
    material.uniforms.uEmissiveIntensity.value =
      currentEmissiveBase + pulse * 0.25 * currentPulseIntensity;

    material.uniforms.uShapeMorph.value = smoothedValues.shapeMorph.update(delta, 1.4);
    material.uniforms.uFresnelPower.value = smoothedValues.fresnelPower.update(delta, lerpSpeed);

    material.uniforms.uColorPrimary.value.r = smoothedValues.colorPrimaryR.update(delta, 0.8);
    material.uniforms.uColorPrimary.value.g = smoothedValues.colorPrimaryG.update(delta, 0.8);
    material.uniforms.uColorPrimary.value.b = smoothedValues.colorPrimaryB.update(delta, 0.8);
    material.uniforms.uColorSecondary.value.r = smoothedValues.colorSecondaryR.update(delta, 0.8);
    material.uniforms.uColorSecondary.value.g = smoothedValues.colorSecondaryG.update(delta, 0.8);
    material.uniforms.uColorSecondary.value.b = smoothedValues.colorSecondaryB.update(delta, 0.8);

    meshRef.current.position.y = smoothedValues.positionY.update(delta, 3.5);
    meshRef.current.position.z = smoothedValues.positionZ.update(delta, 3.5);

    const currentScale = smoothedValues.scale.update(delta, 35);
    meshRef.current.scale.setScalar(currentScale);

    smoothedValues.rotationX.value += delta * 0.008;
    smoothedValues.rotationY.value += delta * 0.016;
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
// EXPORTED COMPONENT
// -------------------------------------------------------------
export const ZoelNormalOrangeOrb: React.FC<ZoelNormalOrangeOrbProps> = ({
  status = 'idle',
  size = 'md',
  className = '',
  onClick
}) => {
  const [simulatedAmp, setSimulatedAmp] = useState(0.25);

  useEffect(() => {
    if (status !== 'speaking') {
      setSimulatedAmp(0.12);
      return;
    }

    const interval = setInterval(() => {
      const amp = 0.35 + Math.random() * 0.6;
      setSimulatedAmp(amp);
    }, 110);

    return () => clearInterval(interval);
  }, [status]);

  const dimensionClass =
    size === 'sm'
      ? 'w-48 h-48'
      : size === 'md'
        ? 'w-64 h-64 sm:w-72 sm:h-72'
        : size === 'lg'
          ? 'w-80 h-80 sm:w-96 sm:h-96'
          : 'w-[420px] h-[420px]';

  return (
    <div
      onClick={onClick}
      className={`relative ${dimensionClass} mx-auto flex items-center justify-center select-none cursor-pointer bg-transparent ${className}`}
      title="ZOEL 3D Orange Orb"
    >
      {/* Seamless Soft Orange Atmospheric Glow (Fades naturally to transparent) */}
      <div
        className="absolute inset-4 rounded-full pointer-events-none transition-all duration-700 blur-3xl opacity-35"
        style={{
          background: 'radial-gradient(circle, #FF6B00 0%, #FFA000 50%, transparent 75%)'
        }}
      />

      {/* 3D WebGL Canvas */}
      <div className="relative z-10 w-full h-full bg-transparent">
        <Canvas
          camera={{ position: [0, 0, 4.8], fov: 45 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
          }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[10, 10, 10]} intensity={1.3} color="#FFF8E7" />
          <pointLight position={[-10, -5, -10]} intensity={0.5} color="#FF9100" />

          <OrangeOrbInner
            status={status}
            amplitude={simulatedAmp}
          />
        </Canvas>
      </div>
    </div>
  );
};

export default ZoelNormalOrangeOrb;
