import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { NavPage } from '../../types';
import { ZoelWorkspace } from '../../lms/components/zoel/ZoelWorkspace';

interface ZoelLandingSectionProps {
  onNavigate: (page: NavPage) => void;
}

export const ZoelLandingSection: React.FC<ZoelLandingSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-16 sm:py-24 bg-[#F4F7FB] border-y border-[#DCE7F2] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#C8D7E8] text-[11px] font-bold text-[#12457F] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#1E75E8]" />
              <span>ZOEL AI • Your Intelligent Learning Companion</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#172B4D] tracking-tight">
              Meet <span className="text-[#12457F]">ZOEL AI</span> Inside AmIzent LMS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('lms')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#12457F] hover:bg-[#0E3766] text-white text-xs font-bold shadow-sm transition-all cursor-pointer w-fit"
          >
            <span>Open LMS Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <ZoelWorkspace
          mode="landing"
          userId="public_landing_visitor"
          userName="Guest"
          role="public_visitor"
          currentView="landing_page"
          onOpenLmsPortal={() => onNavigate('lms')}
        />
      </div>
    </section>
  );
};
