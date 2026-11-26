import React from 'react';
import { ShieldAlert, Lock, AlertTriangle, EyeOff } from 'lucide-react';
import { useContentSecurity, ContentSecurityConfig } from '../../hooks/useContentSecurity';
import { ForensicWatermark } from './ForensicWatermark';

interface ContentSecurityShieldProps {
  children: React.ReactNode;
  userEmail?: string;
  userId?: string;
  showWatermark?: boolean;
  config?: ContentSecurityConfig;
  className?: string;
  badgeLabel?: string;
}

export const ContentSecurityShield: React.FC<ContentSecurityShieldProps> = ({
  children,
  userEmail,
  userId,
  showWatermark = true,
  config,
  className = '',
  badgeLabel = 'DRM Protected'
}) => {
  const { isBlackedOut, securityAlert, drmSessionId } = useContentSecurity(config);

  return (
    <div
      className={`drm-protected-container relative overflow-hidden select-none ${className}`}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }}
      onDragStart={(e) => {
        e.preventDefault();
        return false;
      }}
      style={{
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      {/* Content Layer */}
      <div className={`w-full h-full transition-filter duration-200 ${isBlackedOut ? 'filter blur-2xl opacity-0' : ''}`}>
        {children}
      </div>

      {/* Floating Forensic Watermark Layer */}
      {showWatermark && !isBlackedOut && (
        <ForensicWatermark
          userEmail={userEmail}
          userId={userId}
          drmSessionId={drmSessionId}
        />
      )}

      {/* Transparent Click Shield on Top of Video to catch contextmenu & dragging */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      />

      {/* Discreet DRM Indicator */}
      <div className="absolute top-3 left-3 z-20 pointer-events-none flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white/70 text-[10px] font-mono tracking-wider">
        <Lock className="w-3 h-3 text-emerald-400" />
        <span className="font-semibold">{badgeLabel}</span>
      </div>

      {/* Pure Pitch-Black DRM Capture Frame (Zero Popups, Black Box on Capture like Netflix) */}
      {isBlackedOut && (
        <div 
          className="absolute inset-0 z-50 bg-black pointer-events-none"
          style={{ backgroundColor: '#000000' }}
        />
      )}
    </div>
  );
};
