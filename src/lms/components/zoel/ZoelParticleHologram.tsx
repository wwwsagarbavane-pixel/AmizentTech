import React from 'react';
import { ZoelGoldenHologram, ZoelGoldenHologramProps } from './ZoelGoldenHologram';

export interface ZoelParticleHologramProps extends ZoelGoldenHologramProps {
  modelUrl?: string;
}

export const ZoelParticleHologram: React.FC<ZoelParticleHologramProps> = (props) => {
  return <ZoelGoldenHologram {...props} />;
};

export default ZoelParticleHologram;
