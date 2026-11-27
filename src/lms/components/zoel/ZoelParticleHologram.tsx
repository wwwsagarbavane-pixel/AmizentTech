import React, { useState } from 'react';
import HologramScene from '../../../components/hologramParticles/HologramScene';
import { PRESETS } from '../../../components/hologramParticles/utils/presets';

export interface ZoelParticleHologramProps {
  size?: 'sm' | 'md' | 'lg' | 'full';
  status?: 'idle' | 'listening' | 'thinking' | 'speaking';
  modelUrl?: string;
  className?: string;
}

const PRELOAD_MODELS = ['/glb/bd1.glb', '/glb/bb8.glb'];

export const ZoelParticleHologram: React.FC<ZoelParticleHologramProps> = ({
  size = 'md',
  status = 'idle',
  modelUrl = '/glb/bd1.glb',
  className = ''
}) => {
  const [activeModel, setActiveModel] = useState<string>(modelUrl);

  const containerHeight =
    size === 'sm'
      ? 'h-[220px]'
      : size === 'md'
        ? 'h-[320px] sm:h-[380px]'
        : size === 'lg'
          ? 'h-[400px] sm:h-[460px]'
          : 'h-[500px] sm:h-[600px]';

  // Toggle between BD-1 and BB-8 on double click or click
  const handleToggleModel = () => {
    setActiveModel((prev) => (prev === '/glb/bd1.glb' ? '/glb/bb8.glb' : '/glb/bd1.glb'));
  };

  // Adjust hologram glow / particle speed based on AI status
  const autoRotateSpeed =
    status === 'thinking' ? 2.5 : status === 'speaking' ? 1.4 : status === 'listening' ? 1.0 : 0.75;

  const particleColor =
    status === 'speaking'
      ? '#38bdf8'
      : status === 'thinking'
        ? '#fbbf24'
        : status === 'listening'
          ? '#34d399'
          : '#99c4f0';

  return (
    <div
      onClick={handleToggleModel}
      title="Click to switch hologram model"
      className={`relative w-full ${containerHeight} select-none overflow-hidden rounded-2xl flex items-center justify-center cursor-pointer ${className}`}
    >
      <div className="absolute inset-0 w-full h-full pointer-events-auto">
        <HologramScene
          url={activeModel}
          preloadUrls={PRELOAD_MODELS}
          particleCount={35_000}
          autoRotateSpeed={autoRotateSpeed}
          sphereSize={0.012}
          cylVisible={true}
          gridVisible={true}
          ringVisible={true}
          {...PRESETS.dark}
          color={particleColor}
        />
      </div>
    </div>
  );
};

export default ZoelParticleHologram;
