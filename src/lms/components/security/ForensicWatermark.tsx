import React, { useState, useEffect } from 'react';

interface ForensicWatermarkProps {
  userEmail?: string;
  userId?: string;
  drmSessionId?: string;
  opacity?: number;
}

const POSITIONS = [
  { top: '15%', left: '10%' },
  { top: '25%', right: '12%' },
  { top: '50%', left: '40%' },
  { bottom: '20%', left: '15%' },
  { bottom: '25%', right: '10%' },
  { top: '70%', left: '30%' },
  { top: '35%', right: '25%' }
];

export const ForensicWatermark: React.FC<ForensicWatermarkProps> = ({
  userEmail = 'learner@amizent.com',
  userId = 'AMZ-STU-8821',
  drmSessionId = 'DRM-X79',
  opacity = 0.20
}) => {
  const [posIndex, setPosIndex] = useState(0);
  const [timestamp, setTimestamp] = useState(() => new Date().toLocaleTimeString());

  // Update position every 12 seconds
  useEffect(() => {
    const posTimer = setInterval(() => {
      setPosIndex((prev) => (prev + 1) % POSITIONS.length);
    }, 12000);

    // Update timestamp every 1 second
    const timeTimer = setInterval(() => {
      setTimestamp(new Date().toLocaleTimeString());
    }, 1000);

    return () => {
      clearInterval(posTimer);
      clearInterval(timeTimer);
    };
  }, []);

  const currentPos = POSITIONS[posIndex];

  return (
    <div
      className="absolute pointer-events-none select-none transition-all duration-1000 ease-in-out z-20 flex flex-col items-start gap-0.5"
      style={{
        ...currentPos,
        opacity,
        filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.8))'
      }}
    >
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/40 backdrop-blur-[2px] border border-white/10 text-white font-mono text-[11px] leading-none tracking-tight">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
        <span className="font-semibold">{userEmail}</span>
        <span className="text-white/60">|</span>
        <span className="text-white/80">{userId}</span>
        <span className="text-white/60">|</span>
        <span className="text-amber-300 font-bold">{timestamp}</span>
      </div>
      <span className="text-[9px] font-mono text-white/50 px-1 tracking-widest uppercase">
        AMIZENT ENCRYPTED DRM • {drmSessionId}
      </span>
    </div>
  );
};
