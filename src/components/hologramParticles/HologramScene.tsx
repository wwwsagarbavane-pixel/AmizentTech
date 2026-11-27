import React from "react";
import type { ParticlesHologramProps } from "./types";
import ParticlesHologram from "./ParticlesHologram";

export default function HologramScene(props: ParticlesHologramProps) {
  return <ParticlesHologram {...props} />;
}
