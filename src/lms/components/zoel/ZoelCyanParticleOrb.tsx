import React from 'react';
import { ZoelGoldenHologram, ZoelGoldenHologramProps } from './ZoelGoldenHologram';

export type ZoelCyanParticleOrbProps = ZoelGoldenHologramProps;

export const ZoelCyanParticleOrb: React.FC<ZoelCyanParticleOrbProps> = (props) => {
  return <ZoelGoldenHologram {...props} />;
};

export default ZoelCyanParticleOrb;
