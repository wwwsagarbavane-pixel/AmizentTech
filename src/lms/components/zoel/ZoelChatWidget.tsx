import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LmsView } from '../../types/lmsTypes';
import { ZoelWorkspace } from './ZoelWorkspace';

interface ZoelChatWidgetProps {
  currentView: LmsView;
  onNavigateToView: (view: LmsView) => void;
}

export const ZoelChatWidget: React.FC<ZoelChatWidgetProps> = ({
  currentView,
  onNavigateToView
}) => {
  const { currentUser, activeRole } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Hide floating drawer when user is already inside the dedicated Sidebar ZOEL AI page
  if (currentView === 'zoel_ai') {
    return null;
  }

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open ZOEL AI Assistant"
          className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-50 group flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-white/95 backdrop-blur-xl text-[#12457F] border border-[#C8D7E8] shadow-[0_14px_34px_rgba(18,69,127,0.18)] hover:border-[#1E75E8] hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-[#12457F] via-[#1E75E8] to-[#38BDF8] text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
          </div>
          <div className="text-left leading-tight">
            <div className="text-xs font-black tracking-tight text-[#12457F]">ZOEL AI</div>
            <div className="text-[10px] text-[#64748B] font-semibold hidden sm:block">
              Ask anything
            </div>
          </div>
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-x-3 bottom-20 top-16 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[420px] sm:h-[620px] sm:max-h-[calc(100vh-44px)] z-50 animate-in fade-in zoom-in-95 duration-200">
          <ZoelWorkspace
            mode="drawer"
            userId={currentUser?.id || 'guest'}
            userName={currentUser?.name || 'Learner'}
            role={activeRole}
            currentView={currentView}
            onNavigateToView={onNavigateToView}
            onExpandToSidebarPage={() => {
              setIsOpen(false);
              onNavigateToView('zoel_ai');
            }}
            onCloseDrawer={() => setIsOpen(false)}
          />
        </div>
      )}
    </>
  );
};
