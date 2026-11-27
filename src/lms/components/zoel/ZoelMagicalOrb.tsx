import React from 'react';
import { ZoelGoldenHologram, ZoelGoldenHologramProps } from './ZoelGoldenHologram';

export type ZoelMagicalOrbProps = ZoelGoldenHologramProps;

export const ZoelMagicalOrb: React.FC<ZoelMagicalOrbProps> = (props) => {
  return <ZoelGoldenHologram {...props} />;
};

export default ZoelMagicalOrb;
