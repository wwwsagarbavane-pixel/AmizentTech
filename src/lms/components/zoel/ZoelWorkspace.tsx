import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Database,
  Edit3,
  FileUp,
  Globe,
  History,
  LifeBuoy,
  Maximize2,
  MessageSquare,
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  ThumbsUp,
  Trash2,
  Volume2,
  VolumeX,
  WifiOff,
  X
} from 'lucide-react';
import { LmsRole, LmsView } from '../../types/lmsTypes';
import {
  ZoelConversation,
  ZoelHealthStatus,
  ZoelKnowledgeItem,
  ZoelLanguage,
  ZoelMessage,
  ZoelMetricsSnapshot,
  ZoelUserContextPayload
} from '../../types/zoelTypes';
import {
  ADMIN_SUGGESTED_PROMPTS,
  getRoleDisplayTitle,
  getRoleGroupFromLmsRole,
  PUBLIC_SUGGESTED_PROMPTS,
  STUDENT_SUGGESTED_PROMPTS,
  ZOEL_LANGUAGE_OPTIONS
} from '../../data/zoelPrompts';
import {
  checkZoelHealth,
  clearZoelConversations,
  deleteZoelKnowledge,
  fetchZoelMetrics,
  listZoelKnowledge,
  loadZoelConversations,
  retrieveZoelRag,
  saveZoelConversations,
  sendZoelChat,
  submitZoelFeedback,
  uploadZoelDocument,
  verifyZoelKnowledge
} from '../../services/zoelService';
import {
  checkWebGpuSupport,
  generateWithLocalWebLlm,
  getLoadedWebLlmModel,
  loadLocalWebLlmModel,
  unloadLocalWebLlmModel,
  WEBLLM_MODEL_OPTIONS,
  WebLlmModelId
} from '../../services/webLlmService';
import { ZoelMarkdown } from './ZoelMarkdown';
import { ZoelWaveParticleOrb } from './ZoelWaveParticleOrb';

export interface ZoelWorkspaceProps {
  mode: 'page' | 'drawer' | 'landing';
  userId: string;
  userName: string;
  role: LmsRole | 'public_visitor';
  currentView: LmsView | 'landing_page';
  onNavigateToView?: (view: LmsView) => void;
  onExpandToSidebarPage?: () => void;
  onCloseDrawer?: () => void;
  onOpenLmsPortal?: () => void;
}

const ZoelSapphireOrb: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  status?: 'idle' | 'connecting' | 'listening' | 'thinking' | 'speaking';
}> = ({ size = 'md', status = 'idle' }) => {
  const orbDimension =
    size === 'sm'
      ? 'w-24 h-24'
      : size === 'md'
        ? 'w-32 h-32 sm:w-36 sm:h-36'
        : 'w-40 h-40 sm:w-48 sm:h-48';

  const isSpeaking = status === 'speaking';
  const isThinking = status === 'thinking';
  const isListening = status === 'listening';

  return (
    <div className="relative w-full flex items-center justify-center select-none py-1">
      <ZoelWaveParticleOrb
        size={size}
        status={status}
      />
    </div>
  );
};

function formatTimeLabel(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}


export const ZoelWorkspace: React.FC<ZoelWorkspaceProps> = ({
  mode,
  userId,
  userName,
  role,
  currentView,
  onNavigateToView,
  onExpandToSidebarPage,
  onCloseDrawer,
  onOpenLmsPortal
}) => {
  const isPublic = role === 'public_visitor';
  const roleGroup = isPublic ? 'student' : getRoleGroupFromLmsRole(role);
  const roleTitle = isPublic ? 'LMS Visitor Guide' : getRoleDisplayTitle(role);
  const firstName = userName ? userName.split(' ')[0] : 'there';

  const [panelTab, setPanelTab] = useState<'chat' | 'history'>('chat');
  const [language, setLanguage] = useState<ZoelLanguage>('auto');
  const [healthStatus, setHealthStatus] = useState<ZoelHealthStatus>('checking');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingReply, setStreamingReply] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Two-Way Conversational Voice States
  const [isListening, setIsListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [isVoiceCallMode, setIsVoiceCallMode] = useState(false);
  const [voiceVisualMode, setVoiceVisualMode] = useState<'immersive' | 'docked'>('immersive');
  const [voiceCallStatus, setVoiceCallStatus] = useState<'idle' | 'connecting' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [lastVoicePrompt, setLastVoicePrompt] = useState<string>('');
  const [lastVoiceReply, setLastVoiceReply] = useState<string>('');

  const recognitionRef = useRef<any>(null);
  const isVoiceCallModeRef = useRef(false);
  const isSpeakingRef = useRef(false);
  const isLoadingRef = useRef(false);
  const latestTranscriptRef = useRef('');
  const voiceRestartTimerRef = useRef<number | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);

  // Continuous Learning Correction State
  const [correctingMsgId, setCorrectingMsgId] = useState<string | null>(null);
  const [correctionText, setCorrectionText] = useState('');
  const [knowledgeToast, setKnowledgeToast] = useState<string | null>(null);

  // Knowledge Memory & WebLLM Panel State
  const [knowledgeItems, setKnowledgeItems] = useState<ZoelKnowledgeItem[]>([]);
  const [metrics, setMetrics] = useState<ZoelMetricsSnapshot | null>(null);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [selectedWebLlmModel, setSelectedWebLlmModel] = useState<WebLlmModelId>(
    'Qwen2.5-0.5B-Instruct-q4f16_1-MLC'
  );
  const [webGpuInfo, setWebGpuInfo] = useState<{ checked: boolean; supported: boolean; reason?: string }>({
    checked: false,
    supported: false
  });
  const [localModelReady, setLocalModelReady] = useState<WebLlmModelId | null>(() =>
    getLoadedWebLlmModel()
  );
  const [localLoadStatus, setLocalLoadStatus] = useState<{ text: string; pct: number } | null>(null);

  const [conversations, setConversations] = useState<ZoelConversation[]>(() =>
    loadZoelConversations(userId, roleGroup)
  );
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const userContextPayload: ZoelUserContextPayload = useMemo(
    () => ({
      userId,
      userName,
      role,
      currentView,
      languagePreference: language
    }),
    [userId, userName, role, currentView, language]
  );

  useEffect(() => {
    const loaded = loadZoelConversations(userId, roleGroup);
    setConversations(loaded);
    setActiveConversationId(null);
    setPanelTab('chat');
  }, [userId, roleGroup]);

  useEffect(() => {
    saveZoelConversations(userId, roleGroup, conversations);
  }, [conversations, userId, roleGroup]);

  useEffect(() => {
    let cancelled = false;
    setHealthStatus('checking');
    checkZoelHealth().then((status) => {
      if (!cancelled) setHealthStatus(status);
    });
    return () => {
      cancelled = true;
    };
  }, [mode, userId]);

  useEffect(() => {
    checkWebGpuSupport().then((res) =>
      setWebGpuInfo({ checked: true, supported: res.supported, reason: res.reason })
    );
    if (!isPublic) {
      listZoelKnowledge(userContextPayload).then((res) => setKnowledgeItems(res.items));
    }
    fetchZoelMetrics().then(setMetrics);
  }, [isPublic, userContextPayload]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const populateVoices = () => {
      try {
        const list = window.speechSynthesis.getVoices();
        if (list && list.length > 0) setAvailableVoices(list);
      } catch { }
    };
    populateVoices();
    window.speechSynthesis.onvoiceschanged = populateVoices;

    return () => {
      try {
        window.speechSynthesis?.cancel();
        if (voiceRestartTimerRef.current) {
          clearTimeout(voiceRestartTimerRef.current);
        }
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConversationId) || null,
    [conversations, activeConversationId]
  );

  const messages = activeConversation?.messages || [];
  const isChatMode = panelTab === 'chat' && activeConversation !== null && messages.length > 0;

  const suggestedPrompts = isPublic
    ? PUBLIC_SUGGESTED_PROMPTS
    : roleGroup === 'admin'
      ? ADMIN_SUGGESTED_PROMPTS
      : STUDENT_SUGGESTED_PROMPTS;

  useEffect(() => {
    if (isChatMode) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, isLoading, streamingReply, isChatMode]);

  const showNotice = (msg: string) => {
    setKnowledgeToast(msg);
    window.setTimeout(() => setKnowledgeToast(null), 3200);
  };

  const handleCycleLanguage = () => {
    const order: ZoelLanguage[] = ['auto', 'en', 'hi', 'hinglish'];
    const idx = order.indexOf(language);
    setLanguage(order[(idx + 1) % order.length]);
  };

  const currentLangLabel =
    ZOEL_LANGUAGE_OPTIONS.find((o) => o.value === language)?.label || 'Auto';

  const handleNewConversation = () => {
    setActiveConversationId(null);
    setPanelTab('chat');
    setInput('');
    window.setTimeout(() => inputRef.current?.focus(), 60);
  };

  const handleClearChat = () => {
    if (activeConversationId) {
      setConversations((prev) => prev.filter((c) => c.id !== activeConversationId));
      setActiveConversationId(null);
    } else {
      clearZoelConversations(userId, roleGroup);
      setConversations([]);
    }
    setPanelTab('chat');
  };

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const cleanTextForSpeech = (raw: string): string => {
    return raw
      .replace(/\[COURSE_CARD:course_ai_agents\]/gi, 'Maine screen par Autonomous AI Agents course card aur details open kar di hain.')
      .replace(/\[COURSE_CARD:course_sap_s4hana\]/gi, 'Maine screen par SAP S4HANA course card aur details open kar di hain.')
      .replace(/\[COURSE_CARD:course_cloud_security\]/gi, 'Maine screen par Cloud Security course card aur lab links open kar diye hain.')
      .replace(/\[COURSE_CARD:course_clixie_interactive\]/gi, 'Maine screen par Clixie Interactive course card display kar diya hai.')
      .replace(/\[COURSE_CARD:course_live_genai\]/gi, 'Maine screen par Live Masterclass course card aur WhatsApp link display kar diya hai.')
      .replace(/\[COURSE_CARD:[^\]]+\]/gi, 'Maine screen par course card open kar diya hai.')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_#`~>•]/g, ' ')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[👋📚🎓📹💡⚡🙏]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const stopSpeaking = () => {
    if (activeAudioRef.current) {
      try {
        activeAudioRef.current.pause();
        activeAudioRef.current.currentTime = 0;
      } catch { }
      activeAudioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch { }
    }
    setSpeakingId(null);
    isSpeakingRef.current = false;
  };

  const unlockAudio = () => {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.resume();
      } catch { }
    }
  };

  const selectBestVoice = (isHindi: boolean): SpeechSynthesisVoice | undefined => {
    const list =
      availableVoices.length > 0
        ? availableVoices
        : typeof window !== 'undefined' && 'speechSynthesis' in window
          ? window.speechSynthesis.getVoices()
          : [];
    if (!list || list.length === 0) return undefined;

    const femaleKeywords = [
      'swara',
      'neerja',
      'heera',
      'kalpana',
      'zira',
      'jenny',
      'aria',
      'female',
      'sonia',
      'sunita',
      'geeta',
      'ananya',
      'hazel',
      'susan',
      'catherine',
      'kavya'
    ];
    const maleKeywords = [
      'madhur',
      'prabhat',
      'ravi',
      'hemant',
      'guy',
      'ryan',
      'david',
      'mark',
      'george',
      'male',
      'andrew',
      'brian',
      'steffan',
      'christopher',
      'natural male'
    ];

    const isExplicitMale = (v: SpeechSynthesisVoice) => {
      const name = v.name.toLowerCase();
      return maleKeywords.some((k) => name.includes(k));
    };

    const isNotFemale = (v: SpeechSynthesisVoice) => {
      const name = v.name.toLowerCase();
      return !femaleKeywords.some((k) => name.includes(k));
    };

    // Filter to prioritize high-fidelity Neural / Natural / Google studio voices (ElevenLabs quality)
    // and avoid old robotic Windows SAPI5 "Desktop" voices.
    const isNeuralOrNatural = (v: SpeechSynthesisVoice) => {
      const name = v.name.toLowerCase();
      return (
        name.includes('natural') ||
        name.includes('online') ||
        name.includes('neural') ||
        name.includes('google')
      );
    };

    const isNotDesktopRobotic = (v: SpeechSynthesisVoice) => {
      return !v.name.toLowerCase().includes('desktop');
    };

    if (isHindi) {
      // 1. Top Hindi Neural Male: Microsoft Madhur Online (Natural)
      const madhur = list.find(
        (v) => v.lang.startsWith('hi') && v.name.toLowerCase().includes('madhur')
      );
      if (madhur) return madhur;

      // 2. Google Hindi (Chrome natural studio voice)
      const googleHindi = list.find(
        (v) => v.lang.startsWith('hi') && v.name.includes('Google')
      );
      if (googleHindi) return googleHindi;

      const hemant = list.find(
        (v) => v.lang.startsWith('hi') && v.name.toLowerCase().includes('hemant')
      );
      if (hemant) return hemant;

      const anyNeuralHindi = list.find(
        (v) => v.lang.startsWith('hi') && isNeuralOrNatural(v) && isNotFemale(v)
      );
      if (anyNeuralHindi) return anyNeuralHindi;

      const nonFemaleHindi = list.find(
        (v) => v.lang.startsWith('hi') && isNotFemale(v)
      );
      if (nonFemaleHindi) return nonFemaleHindi;
    }

    // 2. English & Hinglish Male voices (ElevenLabs studio natural quality)
    // A. Microsoft Prabhat Online (Natural) - Studio ElevenLabs-tier Indian English Male
    const prabhat = list.find(
      (v) =>
        (v.lang === 'en-IN' || v.name.includes('India')) &&
        v.name.toLowerCase().includes('prabhat')
    );
    if (prabhat) return prabhat;

    // B. Google UK English Male - Deep, natural human studio baritone
    const googleUkMale = list.find(
      (v) =>
        v.name.toLowerCase().includes('uk english male') ||
        (v.name.includes('Google') && v.name.toLowerCase().includes('male'))
    );
    if (googleUkMale) return googleUkMale;

    // C. Microsoft Guy Online (Natural) - Ultra-realistic US Male
    const guyNatural = list.find(
      (v) =>
        v.name.toLowerCase().includes('guy') &&
        (v.name.includes('Natural') || v.name.includes('Online'))
    );
    if (guyNatural) return guyNatural;

    // D. Microsoft Christopher Online (Natural) or Ryan Online (Natural)
    const neuralUkMale = list.find(
      (v) =>
        (v.name.toLowerCase().includes('christopher') || v.name.toLowerCase().includes('ryan')) &&
        (v.name.includes('Natural') || v.name.includes('Online'))
    );
    if (neuralUkMale) return neuralUkMale;

    // E. Google US English (Natural)
    const googleUs = list.find(
      (v) => v.name.includes('Google') && v.lang.startsWith('en') && isNotFemale(v)
    );
    if (googleUs) return googleUs;

    // F. Microsoft Ravi - English (India)
    const ravi = list.find(
      (v) =>
        (v.lang === 'en-IN' || v.name.includes('India')) &&
        v.name.toLowerCase().includes('ravi')
    );
    if (ravi) return ravi;

    // G. Any Neural/Natural male voice
    const anyNeuralMale = list.find(
      (v) => v.lang.startsWith('en') && isNeuralOrNatural(v) && isNotFemale(v)
    );
    if (anyNeuralMale) return anyNeuralMale;

    // H. Any non-desktop English male voice (avoiding robotic Windows Desktop voices)
    const nonDesktopMale = list.find(
      (v) => v.lang.startsWith('en') && isNotDesktopRobotic(v) && isNotFemale(v)
    );
    if (nonDesktopMale) return nonDesktopMale;

    return list.find((v) => v.lang.startsWith('en') && isNotFemale(v)) || list[0];
  };

  const handleSpeakMessage = (id: string, text: string) => {
    try {
      if (speakingId === id) {
        stopSpeaking();
        if (isVoiceCallModeRef.current) {
          setVoiceCallStatus('listening');
          startListening();
        }
        return;
      }
      stopSpeaking();
      let cleaned = cleanTextForSpeech(text);
      if (!cleaned) return;

      if (isVoiceCallModeRef.current) {
        setLastVoiceReply(text);
        // For snappy, conversational voice talk, speak the first 2-3 sentences
        if (cleaned.length > 320) {
          const sentences = cleaned.match(/[^.!?]+[.!?]+/g);
          if (sentences && sentences.length > 0) {
            cleaned = sentences.slice(0, 3).join(' ').trim();
          } else {
            cleaned = cleaned.slice(0, 300).trim();
          }
        }
      }

      const isHindi = /[\u0900-\u097F]/.test(text) || language === 'hi';
      const langParam = isHindi ? 'hi' : 'en';

      // 1. PRIMARY: Real Human Studio Voice Audio (Google Studio Quality)
      const audioUrl = `http://localhost:3001/api/zoel/tts?text=${encodeURIComponent(
        cleaned.slice(0, 600)
      )}&lang=${langParam}`;
      const audio = new Audio(audioUrl);
      audio.playbackRate = 1.18; // Fast, energetic, natural human tempo
      activeAudioRef.current = audio;

      audio.onplay = () => {
        setSpeakingId(id);
        isSpeakingRef.current = true;
        setVoiceCallStatus('speaking');
      };

      audio.onended = () => {
        setSpeakingId(null);
        isSpeakingRef.current = false;
        activeAudioRef.current = null;
        if (isVoiceCallModeRef.current) {
          setVoiceCallStatus('listening');
          window.setTimeout(() => {
            if (isVoiceCallModeRef.current && !isLoadingRef.current) {
              startListening();
            }
          }, 350);
        } else {
          setVoiceCallStatus('idle');
        }
      };

      audio.onerror = () => {
        // 2. FALLBACK: Built-in SpeechSynthesis if audio stream fails
        console.warn('Google Studio TTS stream failed, falling back to browser neural synthesis.');
        if (!('speechSynthesis' in window)) return;
        try {
          const utterance = new SpeechSynthesisUtterance(cleaned);
          utterance.lang = isHindi ? 'hi-IN' : 'en-IN';
          utterance.rate = 1.18; // Fast, energetic, natural human tempo
          utterance.pitch = 1.0;
          const preferred = selectBestVoice(isHindi);
          if (preferred) utterance.voice = preferred;

          utterance.onstart = () => {
            setSpeakingId(id);
            isSpeakingRef.current = true;
            setVoiceCallStatus('speaking');
          };
          utterance.onend = () => {
            setSpeakingId(null);
            isSpeakingRef.current = false;
            if (isVoiceCallModeRef.current) {
              setVoiceCallStatus('listening');
              window.setTimeout(() => {
                if (isVoiceCallModeRef.current && !isLoadingRef.current) {
                  startListening();
                }
              }, 450);
            } else {
              setVoiceCallStatus('idle');
            }
          };
          window.speechSynthesis.speak(utterance);
        } catch { }
      };

      // Play Google Studio real human voice
      audio.play().catch(() => {
        unlockAudio();
      });
    } catch (err) {
      console.warn('Failed to speak message:', err);
      setSpeakingId(null);
      isSpeakingRef.current = false;
    }
  };

  const startListening = () => {
    const SpeechAPI =
      typeof window !== 'undefined'
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (!SpeechAPI) {
      showNotice('Voice recognition is not supported in this browser. Please use Chrome or Edge.');
      setIsVoiceCallMode(false);
      isVoiceCallModeRef.current = false;
      return;
    }

    stopSpeaking();
    unlockAudio();

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch { }
      }

      const recognition = new SpeechAPI();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      if (language === 'hi') {
        recognition.lang = 'hi-IN';
      } else {
        recognition.lang = 'en-IN'; // naturally handles Indian English & Hinglish
      }

      latestTranscriptRef.current = '';

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceCallStatus('listening');
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((res: any) => res[0]?.transcript || '')
          .join('');
        if (transcript) {
          latestTranscriptRef.current = transcript;
          setInput(transcript);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          showNotice('Microphone access was denied. Please allow microphone in browser settings.');
          setIsVoiceCallMode(false);
          isVoiceCallModeRef.current = false;
          setVoiceCallStatus('idle');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        const spoken = latestTranscriptRef.current.trim();
        if (spoken.length > 0) {
          latestTranscriptRef.current = '';
          // Auto-send immediately without requiring user to click send!
          sendMessageText(spoken);
        } else if (isVoiceCallModeRef.current && !isSpeakingRef.current && !isLoadingRef.current) {
          // If in voice call mode and user was quiet, seamlessly re-listen
          voiceRestartTimerRef.current = window.setTimeout(() => {
            if (isVoiceCallModeRef.current && !isSpeakingRef.current && !isLoadingRef.current) {
              startListening();
            }
          }, 800);
        } else {
          setVoiceCallStatus('idle');
        }
      };

      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    try {
      recognitionRef.current?.stop();
    } catch { }
    setIsListening(false);
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const startVoiceCallMode = () => {
    setIsVoiceCallMode(true);
    isVoiceCallModeRef.current = true;
    setVoiceVisualMode('immersive');
    setLastVoicePrompt('');
    setAutoSpeak(true);
    unlockAudio();

    // Immediate friendly greeting so the user hears the crisp neural audio right away
    const isHindi = language === 'hi';
    const greeting = isHindi
      ? 'Namaste! Main Zoel hoon, aapka AI companion. Batayein aaj aap kya sikhna chahte hain?'
      : 'Hi! I am Zoel, your LMS AI assistant. How can I help you today?';

    setLastVoiceReply(greeting);
    handleSpeakMessage('greeting_call', greeting);
  };

  const endVoiceCallMode = () => {
    setIsVoiceCallMode(false);
    isVoiceCallModeRef.current = false;
    setVoiceVisualMode('immersive');
    setVoiceCallStatus('idle');
    stopSpeaking();
    stopListening();
    if (voiceRestartTimerRef.current) {
      clearTimeout(voiceRestartTimerRef.current);
      voiceRestartTimerRef.current = null;
    }
    showNotice('Voice call ended.');
  };

  const handleSupportAction = () => {
    if (onNavigateToView) {
      onNavigateToView('settings');
      onCloseDrawer?.();
    } else if (onOpenLmsPortal) {
      onOpenLmsPortal();
    }
  };

  const handleToggleWebLlm = async () => {
    if (localModelReady) {
      await unloadLocalWebLlmModel();
      setLocalModelReady(null);
      setLocalLoadStatus(null);
      showNotice('Local WebLLM unloaded from browser memory.');
      return;
    }

    setLocalLoadStatus({ text: 'Checking WebGPU...', pct: 2 });
    const res = await loadLocalWebLlmModel(selectedWebLlmModel, (text, pct) => {
      setLocalLoadStatus({ text, pct });
    });

    if (res.ok) {
      setLocalModelReady(selectedWebLlmModel);
      showNotice(`Local model ${selectedWebLlmModel.split('-q')[0]} ready!`);
    } else {
      setLocalLoadStatus(null);
      showNotice(res.error || 'WebGPU unavailable; using server RAG + Gemini.');
    }
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    setUploadingDoc(true);
    const res = await uploadZoelDocument({
      file,
      userContext: userContextPayload,
      shareWithRole: roleGroup === 'admin'
    });
    setUploadingDoc(false);

    if (res.ok) {
      showNotice(`Indexed ${res.chunksIndexed} chunks from ${file.name} (${res.verificationStatus}).`);
      const list = await listZoelKnowledge(userContextPayload);
      setKnowledgeItems(list.items);
    } else {
      showNotice(res.error || 'Could not upload document.');
    }
  };

  const handleSaveHelpfulMemory = async (msgIndex: number, aiMsg: ZoelMessage) => {
    setLikedIds((prev) => ({ ...prev, [aiMsg.id]: true }));
    if (isPublic) return;

    const prevUserMsg = [...messages.slice(0, msgIndex)]
      .reverse()
      .find((m) => m.role === 'user');
    const res = await submitZoelFeedback({
      question: prevUserMsg?.content || aiMsg.content.slice(0, 80),
      answer: aiMsg.content,
      helpful: true,
      userContext: userContextPayload
    });

    if (res.ok) {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConversationId
            ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === aiMsg.id
                  ? {
                    ...m,
                    feedbackSaved:
                      roleGroup === 'admin' ? 'Verified in Memory' : 'Saved to Your Memory'
                  }
                  : m
              )
            }
            : c
        )
      );
      showNotice(res.message || 'Saved to ZOEL Memory.');
    }
  };

  const handleSubmitCorrection = async (msgIndex: number, aiMsg: ZoelMessage) => {
    const clean = correctionText.trim();
    if (!clean || isPublic) return;
    const prevUserMsg = [...messages.slice(0, msgIndex)]
      .reverse()
      .find((m) => m.role === 'user');

    const res = await submitZoelFeedback({
      question: prevUserMsg?.content || 'Knowledge correction',
      correctionText: clean,
      userContext: userContextPayload
    });

    setCorrectingMsgId(null);
    setCorrectionText('');
    if (res.ok) {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConversationId
            ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === aiMsg.id
                  ? { ...m, feedbackSaved: 'Knowledge Updated' }
                  : m
              )
            }
            : c
        )
      );
      showNotice(res.message || 'Correction recorded in ZOEL Knowledge.');
    } else {
      showNotice(res.error || 'Failed to save correction.');
    }
  };

  const sendMessageText = async (
    rawText: string,
    overrideHistory?: ZoelMessage[],
    overrideConvId?: string
  ) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const nowIso = new Date().toISOString();
    let targetId = overrideConvId ?? activeConversationId;
    let updatedHistory: ZoelMessage[];

    if (overrideHistory) {
      updatedHistory = overrideHistory;
    } else {
      const userMsg: ZoelMessage = {
        id: `msg_${Date.now()}_u`,
        role: 'user',
        content: trimmed,
        timestamp: nowIso
      };

      if (!targetId) {
        targetId = `conv_${Date.now()}`;
        const newConv: ZoelConversation = {
          id: targetId,
          title: trimmed.length > 44 ? `${trimmed.slice(0, 44)}...` : trimmed,
          roleGroup,
          updatedAt: nowIso,
          messages: [userMsg]
        };
        updatedHistory = [userMsg];
        setConversations((prev) => [newConv, ...prev]);
        setActiveConversationId(targetId);
      } else {
        const existing = conversations.find((c) => c.id === targetId);
        updatedHistory = [...(existing?.messages || []), userMsg];
        setConversations((prev) =>
          prev.map((c) =>
            c.id === targetId
              ? {
                ...c,
                title: c.messages.length === 0 ? trimmed.slice(0, 44) : c.title,
                updatedAt: nowIso,
                messages: updatedHistory
              }
              : c
          )
        );
      }
    }

    setInput('');
    setPanelTab('chat');
    setIsLoading(true);
    isLoadingRef.current = true;
    if (isVoiceCallModeRef.current) {
      setLastVoicePrompt(trimmed);
      setVoiceCallStatus('thinking');
    }
    setStreamingReply('');

    // Hybrid Route: If local WebLLM is loaded, run zero-Gemini RAG retrieval + local inference first
    if (localModelReady && language === 'auto' && !/[^\x00-\x7F]/.test(trimmed)) {
      const rag = await retrieveZoelRag(trimmed, userContextPayload);
      if (rag.ok && rag.directReply) {
        setIsLoading(false);
        isLoadingRef.current = false;
        const directMsg: ZoelMessage = {
          id: `msg_${Date.now()}_a`,
          role: 'assistant',
          content: rag.directReply,
          route: rag.route,
          sourcesUsed: rag.sourcesUsed,
          timestamp: new Date().toISOString()
        };
        setConversations((prev) =>
          prev.map((c) =>
            c.id === targetId
              ? { ...c, updatedAt: directMsg.timestamp, messages: [...c.messages, directMsg] }
              : c
          )
        );
        if (isVoiceCallModeRef.current) {
          handleSpeakMessage(directMsg.id, rag.directReply);
        }
        return;
      }

      if (rag.ok && rag.hasReliableMatch && rag.formattedContext) {
        const localRes = await generateWithLocalWebLlm({
          ragContext: rag.formattedContext,
          question: trimmed,
          roleLabel: roleTitle,
          onTokenDelta: (partial) => setStreamingReply(partial)
        });
        setStreamingReply('');

        if (localRes.ok && localRes.reply) {
          setIsLoading(false);
          isLoadingRef.current = false;
          const localMsg: ZoelMessage = {
            id: `msg_${Date.now()}_a`,
            role: 'assistant',
            content: localRes.reply,
            route: 'webllm_local',
            sourcesUsed: rag.sourcesUsed,
            timestamp: new Date().toISOString()
          };
          setConversations((prev) =>
            prev.map((c) =>
              c.id === targetId
                ? { ...c, updatedAt: localMsg.timestamp, messages: [...c.messages, localMsg] }
                : c
            )
          );
          if (isVoiceCallModeRef.current) {
            handleSpeakMessage(localMsg.id, localRes.reply);
          }
          return;
        }
      }
    }

    // Standard Backend Hybrid Route (Clarification / Cache / Verified Memory / Local RAG / Gemini Free Tier)
    const result = await sendZoelChat(updatedHistory, userContextPayload);
    setIsLoading(false);
    isLoadingRef.current = false;
    setStreamingReply('');

    if (result.ok && result.reply) {
      setHealthStatus('online');
      const aiMsg: ZoelMessage = {
        id: `msg_${Date.now()}_a`,
        role: 'assistant',
        content: result.reply,
        route: result.route,
        sourcesUsed: result.sourcesUsed,
        cached: result.cached,
        timestamp: new Date().toISOString()
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? { ...c, updatedAt: aiMsg.timestamp, messages: [...c.messages, aiMsg] }
            : c
        )
      );
      if (isVoiceCallModeRef.current) {
        handleSpeakMessage(aiMsg.id, result.reply);
      }
    } else {
      if (result.code === 'QUOTA_EXHAUSTED') setHealthStatus('quota_exhausted');
      else if (result.code === 'OFFLINE') setHealthStatus('offline');

      const errMsg: ZoelMessage = {
        id: `msg_${Date.now()}_e`,
        role: 'error',
        content: result.error || 'Unable to reach ZOEL AI right now.',
        errorCode: result.code,
        showSupportAction: true,
        timestamp: new Date().toISOString()
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? { ...c, updatedAt: errMsg.timestamp, messages: [...c.messages, errMsg] }
            : c
        )
      );
      if (isVoiceCallModeRef.current) {
        handleSpeakMessage(errMsg.id, errMsg.content);
      }
    }
  };

  const handleRegenerateLast = () => {
    if (!activeConversation || isLoading) return;
    const lastUserIndex = [...activeConversation.messages]
      .reverse()
      .findIndex((m) => m.role === 'user');
    if (lastUserIndex === -1) return;
    const actualIdx = activeConversation.messages.length - 1 - lastUserIndex;
    const trimmedHistory = activeConversation.messages.slice(0, actualIdx + 1);
    const lastUserPrompt = trimmedHistory[trimmedHistory.length - 1].content;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id ? { ...c, messages: trimmedHistory } : c
      )
    );
    sendMessageText(lastUserPrompt, trimmedHistory, activeConversation.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessageText(input);
    }
  };

  const statusMeta = useMemo(() => {
    switch (healthStatus) {
      case 'online':
        return { dot: 'bg-emerald-500', text: localModelReady ? 'Hybrid (Local + Gemini)' : 'Online' };
      case 'quota_exhausted':
        return { dot: 'bg-amber-500', text: 'Quota Paused' };
      case 'unconfigured':
        return { dot: 'bg-amber-500', text: 'Setup Needed' };
      case 'offline':
        return { dot: 'bg-rose-500', text: 'Offline' };
      default:
        return { dot: 'bg-[#1E75E8] animate-pulse', text: 'Connecting' };
    }
  }, [healthStatus, localModelReady]);

  const containerHeightClass =
    mode === 'page'
      ? 'h-full flex-1 min-h-0 rounded-[24px] sm:rounded-[28px]'
      : mode === 'landing'
        ? 'min-h-[520px] rounded-[28px]'
        : 'h-full rounded-[24px]';

  return (
    <div
      className={`relative flex flex-col overflow-hidden border border-[#DCE7F2] bg-gradient-to-br from-[#F8FBFF] via-[#FFFFFF] to-[#EEF5FD] text-[#172B4D] shadow-[0_20px_60px_rgba(18,69,127,0.08)] ${containerHeightClass}`}
    >
      <div className="pointer-events-none absolute -top-24 -left-16 w-80 h-80 rounded-full bg-sky-200/30 blur-[90px]" />
      <div className="pointer-events-none absolute top-1/3 -right-16 w-80 h-80 rounded-full bg-blue-200/25 blur-[100px]" />

      {/* Minimal Top Utility Bar matching LMS frosted capsule aesthetic */}
      <header className="relative z-10 px-4 sm:px-6 py-3 flex items-center justify-between border-b border-[#E5EEF8]/90 bg-white/90 backdrop-blur-2xl shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          {(isChatMode || panelTab !== 'chat') && (
            <button
              type="button"
              onClick={() => {
                if (panelTab !== 'chat') setPanelTab('chat');
                else setActiveConversationId(null);
              }}
              title="Back"
              className="w-8 h-8 rounded-full bg-white shadow-xs border border-slate-200/80 hover:bg-slate-50 text-[#12457F] flex items-center justify-center transition-all cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {/* AI Avatar Capsule */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#12457F] to-[#1E75E8] text-white flex items-center justify-center shadow-xs ring-2 ring-white shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-black tracking-tight text-[#12457F] leading-none">ZOEL AI</span>
              <span className="px-2 py-0.5 rounded-full bg-white border border-[#DCE7F2] text-[10px] font-bold text-[#12457F] flex items-center gap-1 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Online</span>
              </span>
            </div>
            <div className="text-[11px] text-[#64748B] font-medium truncate leading-tight mt-1">
              {isChatMode && activeConversation ? activeConversation.title : roleTitle}
            </div>
          </div>
        </div>

        {/* Right Frosted Control Capsules (Matching Image 2 Reference) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* 1. Live Voice Button */}
          <button
            type="button"
            onClick={isVoiceCallMode ? endVoiceCallMode : startVoiceCallMode}
            title={isVoiceCallMode ? 'Exit Live Voice Mode' : 'Start Live Voice Talk with ZOEL'}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-xs shrink-0 ${isVoiceCallMode
              ? 'bg-rose-500 text-white animate-pulse ring-2 ring-rose-200'
              : 'bg-white hover:bg-sky-50 text-[#1E75E8] border border-slate-200/80 hover:border-[#1E75E8]'
              }`}
          >
            {isVoiceCallMode ? (
              <PhoneOff className="w-3.5 h-3.5" />
            ) : (
              <Mic className="w-4 h-4 text-[#1E75E8]" />
            )}
          </button>

          {speakingId && (
            <button
              type="button"
              onClick={stopSpeaking}
              title="Click to stop speaking"
              className="h-8 px-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold shadow-xs cursor-pointer animate-pulse transition-colors flex items-center gap-1"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>Stop</span>
            </button>
          )}

          {/* 2. History Button */}
          <button
            type="button"
            onClick={() => setPanelTab((prev) => (prev === 'history' ? 'chat' : 'history'))}
            title="Chat History"
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-xs shrink-0 ${panelTab === 'history'
              ? 'bg-[#12457F] text-white border border-[#12457F]'
              : 'bg-white hover:bg-slate-50 border border-slate-200/80 text-slate-600 hover:text-[#12457F]'
              }`}
          >
            <History className="w-4 h-4" />
          </button>

          {/* 3. New Chat Button */}
          <button
            type="button"
            onClick={handleNewConversation}
            title="New Conversation"
            className="w-8 h-8 rounded-full bg-white hover:bg-slate-50 border border-slate-200/80 text-slate-600 hover:text-[#12457F] shadow-xs flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
          </button>

          {/* 4. Trash / Clear Chat Button */}
          <button
            type="button"
            onClick={handleClearChat}
            title="Clear Chat / Conversation"
            className="w-8 h-8 rounded-full bg-white hover:bg-rose-50 border border-slate-200/80 hover:border-rose-200 text-slate-500 hover:text-rose-600 shadow-xs flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {mode === 'drawer' && (
            <>
              <div className="w-px h-4 bg-slate-200 mx-0.5 shrink-0" />

              {onExpandToSidebarPage && (
                <button
                  type="button"
                  onClick={onExpandToSidebarPage}
                  title="Open Full ZOEL Workspace"
                  className="w-8 h-8 rounded-full bg-white hover:bg-slate-50 border border-slate-200/80 text-slate-600 hover:text-[#12457F] shadow-xs flex items-center justify-center transition-all cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              )}

              {onCloseDrawer && (
                <button
                  type="button"
                  onClick={onCloseDrawer}
                  title="Close"
                  className="w-8 h-8 rounded-full bg-white hover:bg-rose-50 border border-slate-200/80 hover:border-rose-200 text-slate-500 hover:text-rose-600 shadow-xs flex items-center justify-center transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      </header>

      {/* GEMINI LIVE / CHATGPT VOICE IMMERSIVE CANVAS */}
      {isVoiceCallMode && voiceVisualMode === 'immersive' ? (
        <div className="relative z-20 flex-1 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#091D34] via-[#0E2F54] to-[#07172A] text-white p-5 sm:p-7 select-none animate-in fade-in duration-300">
          {/* Subtle clean ambient background */}
          <div className="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full bg-sky-500/10 blur-[95px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-20 w-96 h-96 rounded-full bg-blue-500/15 blur-[100px]" />

          {/* Minimal Clean Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4 text-sky-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black tracking-tight text-white">ZOEL LIVE</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-bold text-emerald-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>Two-Way Call</span>
                  </span>
                  <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-[10px] font-semibold text-sky-200">
                    Male Voice
                  </span>
                </div>
                <span className="text-[10px] text-sky-200/70 font-semibold">Hands-Free Conversational Voice</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setVoiceVisualMode('docked')}
                title="View full chat & course history"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-all cursor-pointer backdrop-blur-md"
              >
                <MessageSquare className="w-3.5 h-3.5 text-sky-300" />
                <span className="hidden sm:inline">Show Chat</span>
              </button>
              <button
                type="button"
                onClick={endVoiceCallMode}
                title="End Call"
                className="w-8 h-8 rounded-full bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 border border-rose-400/30 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center 3D Sapphire Orb */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto py-2 space-y-5">
            <div className="relative w-full mx-auto flex items-center justify-center">
              <ZoelSapphireOrb
                size={mode === 'drawer' ? 'md' : 'lg'}
                status={voiceCallStatus}
              />
            </div>

            {/* 5-Bar Equalizer Audio Visualizer */}
            <div className="flex items-center gap-1.5 h-8">
              <span className={`w-1 rounded-full bg-sky-400 transition-all ${voiceCallStatus === 'speaking' ? 'animate-voice-bar-1' : voiceCallStatus === 'listening' ? 'animate-voice-bar-2' : 'h-1 opacity-30'}`} />
              <span className={`w-1 rounded-full bg-sky-300 transition-all ${voiceCallStatus === 'speaking' ? 'animate-voice-bar-2' : voiceCallStatus === 'listening' ? 'animate-voice-bar-3' : 'h-1 opacity-30'}`} />
              <span className={`w-1 rounded-full bg-white transition-all ${voiceCallStatus === 'speaking' ? 'animate-voice-bar-3' : voiceCallStatus === 'listening' ? 'animate-voice-bar-4' : 'h-1 opacity-30'}`} />
              <span className={`w-1 rounded-full bg-sky-300 transition-all ${voiceCallStatus === 'speaking' ? 'animate-voice-bar-4' : voiceCallStatus === 'listening' ? 'animate-voice-bar-5' : 'h-1 opacity-30'}`} />
              <span className={`w-1 rounded-full bg-sky-400 transition-all ${voiceCallStatus === 'speaking' ? 'animate-voice-bar-5' : voiceCallStatus === 'listening' ? 'animate-voice-bar-1' : 'h-1 opacity-30'}`} />
            </div>

            {/* Status Pill */}
            <div>
              {voiceCallStatus === 'connecting' && (
                <div className="px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-xs font-bold tracking-wide flex items-center gap-2 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-cyan-300 animate-ping" />
                  <span>Connecting live voice channel...</span>
                </div>
              )}
              {voiceCallStatus === 'listening' && (
                <div className="px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold tracking-wide flex items-center gap-2 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Listening... Speak anytime in Hindi or English</span>
                </div>
              )}
              {voiceCallStatus === 'thinking' && (
                <div className="px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold tracking-wide flex items-center gap-2 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-amber-300 animate-bounce" />
                  <span>ZOEL is thinking...</span>
                </div>
              )}
              {voiceCallStatus === 'speaking' && (
                <div className="px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 text-xs font-bold tracking-wide flex items-center gap-2 shadow-xs">
                  <Volume2 className="w-3.5 h-3.5 text-sky-300 animate-pulse" />
                  <span>ZOEL is speaking out loud...</span>
                </div>
              )}
              {voiceCallStatus === 'idle' && (
                <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-100 text-xs font-medium">
                  Tap microphone to talk
                </div>
              )}
            </div>

            {/* Live Subtitle Transcript & Response Box */}
            <div className="max-w-md w-full text-center space-y-2 px-2 select-text">
              {lastVoicePrompt && (
                <p className="text-xs text-sky-200/90 italic font-medium truncate">
                  You: &ldquo;{lastVoicePrompt}&rdquo;
                </p>
              )}
              {lastVoiceReply ? (
                <div className="max-h-40 overflow-y-auto no-scrollbar px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-xs sm:text-[13px] text-white/95 leading-relaxed text-left">
                  <ZoelMarkdown text={lastVoiceReply} onNavigateToView={onNavigateToView} />
                </div>
              ) : (
                <p className="text-xs text-sky-200/60 font-normal">
                  Say <span className="text-white font-semibold">&ldquo;Hi Zoel&rdquo;</span> or ask about courses, SAP, AI agents, or live classes.
                </p>
              )}
            </div>
          </div>

          {/* Bottom Glass Floating Controls */}
          <div className="relative z-10 flex items-center justify-center gap-5 max-w-sm mx-auto w-full pt-1">
            <button
              type="button"
              onClick={handleCycleLanguage}
              title="Change Voice Language"
              className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold backdrop-blur-md transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 inline mr-1 text-sky-300" />
              <span>{currentLangLabel}</span>
            </button>

            <button
              type="button"
              onClick={toggleListening}
              title={isListening ? 'Stop Listening' : 'Speak to ZOEL'}
              className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-105 active:scale-95 cursor-pointer ${isListening
                ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-[0_0_25px_rgba(244,63,94,0.6)] ring-4 ring-rose-400/40'
                : 'bg-gradient-to-tr from-[#1E75E8] to-[#38BDF8] hover:brightness-110 text-white shadow-[0_0_25px_rgba(56,189,248,0.5)] ring-4 ring-sky-300/30'
                }`}
            >
              {isListening ? (
                <MicOff className="w-7 h-7 animate-pulse" />
              ) : (
                <Mic className="w-7 h-7" />
              )}
            </button>

            <button
              type="button"
              onClick={endVoiceCallMode}
              title="End Voice Call"
              className="w-11 h-11 rounded-full bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-300 flex items-center justify-center shadow-xs transition-all cursor-pointer"
            >
              <PhoneOff className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Knowledge Update Notification Pill */}
          {knowledgeToast && (
            <div className="relative z-20 mx-auto mt-2 px-3.5 py-1.5 rounded-full bg-[#12457F] text-white text-[11px] font-semibold flex items-center gap-1.5 shadow-md animate-in fade-in">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" />
              <span>{knowledgeToast}</span>
            </div>
          )}



          {/* VIEW 2: HISTORY DRAWER */}
          {panelTab === 'history' && (
            <div className="relative z-10 flex-1 overflow-y-auto p-5 sm:p-8">
              <div className="max-w-2xl mx-auto space-y-3">
                <div className="flex items-center justify-between pb-1">
                  <h3 className="text-sm font-black text-[#12457F]">Recent Conversations</h3>
                  <button
                    type="button"
                    onClick={handleNewConversation}
                    className="px-3.5 py-1.5 rounded-full bg-[#12457F] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Chat</span>
                  </button>
                </div>

                {conversations.length === 0 ? (
                  <div className="rounded-2xl bg-white border border-[#DCE7F2] p-8 text-center text-xs text-[#64748B]">
                    No conversation history yet. Ask ZOEL anything to start!
                  </div>
                ) : (
                  conversations.map((conv) => (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => {
                        setActiveConversationId(conv.id);
                        setPanelTab('chat');
                      }}
                      className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-white hover:bg-[#F4F7FB] border border-[#DCE7F2] text-left transition-colors cursor-pointer"
                    >
                      <div className="min-w-0 pr-3">
                        <div className="text-xs font-bold text-[#172B4D] truncate">{conv.title}</div>
                        <div className="text-[10px] text-[#64748B] mt-0.5">
                          {conv.messages.length} messages • {formatTimeLabel(conv.updatedAt)}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#758EA8] shrink-0" />
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          {/* VIEW 3: MINIMAL CENTER ORB WELCOME WORKSPACE */}
          {panelTab === 'chat' && !isChatMode && (
            <div className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-8 py-3 sm:py-5 flex flex-col justify-between min-h-0">
              {(healthStatus === 'offline' || healthStatus === 'quota_exhausted') && (
                <div className="w-full max-w-2xl mx-auto rounded-2xl px-4 py-2.5 bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2">
                    <WifiOff className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>
                      {healthStatus === 'quota_exhausted'
                        ? 'Free-tier AI quota reached. Requests paused.'
                        : 'ZOEL AI server is offline.'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSupportAction}
                    className="font-bold text-[#12457F] hover:underline cursor-pointer shrink-0"
                  >
                    Help &amp; Support
                  </button>
                </div>
              )}

              {/* TRUE OPTICAL CENTER HERO GROUP (Heading + 3D Orb + Suggestions) */}
              <div className="flex-1 w-full max-w-2xl mx-auto flex flex-col items-center justify-center text-center my-auto py-2 sm:py-4 space-y-4 sm:space-y-6">
                <h2
                  className={`${mode === 'drawer' ? 'text-lg sm:text-xl' : 'text-xl sm:text-3xl'
                    } tracking-tight leading-snug max-w-xl mx-auto`}
                >
                  <span className="text-[#8FA3B8] font-semibold">ZOEL AI Powers </span>
                  <span className="text-[#12457F] font-black">Easy Learning</span>
                  <span className="text-[#8FA3B8] font-semibold"> And </span>
                  <span className="text-[#172B4D] font-black block sm:inline">Instant LMS Help</span>
                </h2>

                <ZoelSapphireOrb
                  size={mode === 'drawer' ? 'sm' : 'md'}
                  status={isLoading ? 'thinking' : 'idle'}
                />

                {mode === 'landing' && (
                  <p className="text-xs text-[#5B708A] max-w-md leading-relaxed mx-auto">
                    Ask about AmIzent courses, SAP &amp; GenAI tracks, assignments, or onboarding in English, हिंदी, or Hinglish.
                  </p>
                )}

                {/* Prompt Suggestion Pills */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-xl mx-auto pt-1">
                  {suggestedPrompts.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => sendMessageText(item.prompt)}
                      className="px-3.5 py-1.5 rounded-full bg-white/95 hover:bg-white border border-[#DCE7F2] hover:border-[#1E75E8] text-[11px] font-semibold text-[#172B4D] hover:text-[#12457F] shadow-2xs hover:shadow-xs transition-all cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* ANCHORED BOTTOM INPUT BAR */}
              <div className="w-full max-w-2xl mx-auto space-y-2 shrink-0 pb-1 sm:pb-2 pt-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessageText(input);
                  }}
                  className="rounded-[20px] sm:rounded-[22px] bg-white/95 backdrop-blur-xl border border-[#C8D7E8] focus-within:border-[#1E75E8] shadow-[0_12px_32px_rgba(18,69,127,0.08)] px-4 pt-3 pb-2.5 space-y-2.5 transition-colors"
                >
                  <textarea
                    ref={inputRef}
                    rows={mode === 'drawer' ? 1 : 2}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    maxLength={2000}
                    disabled={isLoading || healthStatus === 'quota_exhausted'}
                    placeholder={
                      healthStatus === 'quota_exhausted'
                        ? 'Free-tier quota reached. Open Help & Support.'
                        : `Ask me anything, ${firstName}...`
                    }
                    className="w-full bg-transparent resize-none border-none outline-none text-[13px] text-[#172B4D] placeholder:text-[#8FA3B8] leading-relaxed"
                  />

                  {/* Active Voice Listening Banner */}
                  {!isVoiceCallMode && isListening && (
                    <div className="flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-50 to-sky-50 border border-rose-200 text-xs font-semibold text-rose-800 animate-in fade-in">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        <span>Listening... Speak in Hindi, Hinglish, or English</span>
                      </div>
                      <button
                        type="button"
                        onClick={toggleListening}
                        className="text-[11px] font-bold text-rose-700 underline cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={handleCycleLanguage}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F7FB] hover:bg-[#E7F0FA] border border-[#DCE7F2] text-[11px] font-semibold text-[#172B4D] cursor-pointer transition-colors"
                      >
                        <Globe className="w-3.5 h-3.5 text-[#1E75E8]" />
                        <span>{currentLangLabel}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleSupportAction}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F7FB] hover:bg-[#E7F0FA] border border-[#DCE7F2] text-[11px] font-semibold text-[#172B4D] cursor-pointer transition-colors"
                      >
                        <LifeBuoy className="w-3.5 h-3.5 text-[#12457F]" />
                        <span>{isPublic ? 'LMS Portal' : 'Support'}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleListening}
                        title={isListening ? 'Stop Listening' : 'Speak with Voice'}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${isListening
                          ? 'bg-rose-500 text-white animate-pulse shadow-sm ring-2 ring-rose-200'
                          : 'bg-[#F4F7FB] hover:bg-[#E7F0FA] text-[#1E75E8]'
                          }`}
                      >
                        {isListening ? (
                          <MicOff className="w-4 h-4 animate-bounce" />
                        ) : (
                          <Mic className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="submit"
                        disabled={isLoading || !input.trim() || healthStatus === 'quota_exhausted'}
                        aria-label="Send message"
                        className="w-8 h-8 rounded-full bg-gradient-to-r from-[#12457F] to-[#1E75E8] hover:brightness-105 disabled:opacity-40 text-white flex items-center justify-center shadow-xs transition-all cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* VIEW 4: ACTIVE CONVERSATION */}
          {panelTab === 'chat' && isChatMode && (
            <>
              <div className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
                <div className="max-w-3xl mx-auto space-y-4">
                  {messages.map((msg, idx) => {
                    const isLastAssistant = msg.role === 'assistant' && idx === messages.length - 1;

                    if (msg.role === 'user') {
                      return (
                        <div key={msg.id} className="flex justify-end">
                          <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-[#12457F] text-white px-4 py-2.5 shadow-sm">
                            <p className="text-[13px] leading-relaxed whitespace-pre-wrap break-words">
                              {msg.content}
                            </p>
                            <div className="text-[9px] text-sky-200/90 text-right mt-1">
                              {formatTimeLabel(msg.timestamp)}
                            </div>
                          </div>
                        </div>
                      );
                    }

                    if (msg.role === 'error') {
                      return (
                        <div key={msg.id} className="flex justify-start">
                          <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-900 space-y-2">
                            <p className="leading-relaxed">{msg.content}</p>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => checkZoelHealth().then(setHealthStatus)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-rose-200 text-[11px] font-bold text-rose-700 cursor-pointer"
                              >
                                <RefreshCw className="w-3 h-3" />
                                <span>Retry Check</span>
                              </button>
                              {msg.showSupportAction && (
                                <button
                                  type="button"
                                  onClick={handleSupportAction}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#12457F] text-[11px] font-bold text-white cursor-pointer"
                                >
                                  <LifeBuoy className="w-3 h-3" />
                                  <span>{isPublic ? 'Open LMS Support' : 'Human Support'}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={msg.id} className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#12457F] to-[#1E75E8] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                          <Sparkles className="w-3.5 h-3.5" />
                        </div>
                        <div className="max-w-[86%] rounded-2xl rounded-tl-sm bg-white border border-[#DCE7F2] px-4 py-3 shadow-2xs space-y-2">
                          <ZoelMarkdown text={msg.content} onNavigateToView={onNavigateToView} />

                          {/* Feedback Confirmation (only if saved) */}
                          {msg.feedbackSaved && (
                            <div className="pt-1">
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[9.5px] font-bold text-emerald-700">
                                {msg.feedbackSaved}
                              </span>
                            </div>
                          )}

                          {/* Actions Footer */}
                          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[#64748B]">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => handleCopyMessage(msg.id, msg.content)}
                                title="Copy"
                                className="hover:text-[#12457F] transition-colors cursor-pointer"
                              >
                                {copiedId === msg.id ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSaveHelpfulMemory(idx, msg)}
                                title="Mark helpful & save to memory"
                                className={`transition-colors cursor-pointer ${likedIds[msg.id] ? 'text-[#1E75E8]' : 'hover:text-[#12457F]'
                                  }`}
                              >
                                <ThumbsUp className="w-3.5 h-3.5" />
                              </button>
                              {!isPublic && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCorrectingMsgId((prev) => (prev === msg.id ? null : msg.id));
                                    setCorrectionText('');
                                  }}
                                  title="Correct / Teach ZOEL"
                                  className={`transition-colors cursor-pointer ${correctingMsgId === msg.id ? 'text-[#12457F]' : 'hover:text-[#12457F]'
                                    }`}
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleSpeakMessage(msg.id, msg.content)}
                                title={speakingId === msg.id ? 'Stop' : 'Listen'}
                                className={`transition-colors cursor-pointer ${speakingId === msg.id ? 'text-[#1E75E8]' : 'hover:text-[#12457F]'
                                  }`}
                              >
                                {speakingId === msg.id ? (
                                  <VolumeX className="w-3.5 h-3.5" />
                                ) : (
                                  <Volume2 className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-[9px] text-[#8FA3B8]">
                                {formatTimeLabel(msg.timestamp)}
                              </span>
                              {isLastAssistant && !isLoading && (
                                <button
                                  type="button"
                                  onClick={handleRegenerateLast}
                                  title="Regenerate"
                                  className="hover:text-[#12457F] transition-colors cursor-pointer"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Inline Correction Input */}
                          {correctingMsgId === msg.id && (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                handleSubmitCorrection(idx, msg);
                              }}
                              className="pt-2 flex items-center gap-1.5"
                            >
                              <input
                                type="text"
                                value={correctionText}
                                onChange={(e) => setCorrectionText(e.target.value)}
                                placeholder="Provide verified answer or correction..."
                                className="flex-1 px-3 py-1.5 rounded-xl bg-[#F4F7FB] border border-[#DCE7F2] text-xs text-[#172B4D] outline-none focus:border-[#1E75E8]"
                              />
                              <button
                                type="submit"
                                className="px-3 py-1.5 rounded-xl bg-[#12457F] text-white text-[11px] font-bold cursor-pointer"
                              >
                                Save
                              </button>
                            </form>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Streaming WebLLM Preview or Typing Indicator */}
                  {isLoading && (
                    <div className="flex items-start gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#12457F] to-[#1E75E8] text-white flex items-center justify-center shrink-0">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      {streamingReply ? (
                        <div className="max-w-[86%] rounded-2xl rounded-tl-sm bg-white border border-[#DCE7F2] px-4 py-3 shadow-2xs">
                          <ZoelMarkdown text={streamingReply} onNavigateToView={onNavigateToView} />
                        </div>
                      ) : (
                        <div className="px-4 py-2.5 rounded-full bg-white border border-[#DCE7F2] flex items-center gap-1.5 shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#12457F] animate-bounce [animation-delay:0ms]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1E75E8] animate-bounce [animation-delay:150ms]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-bounce [animation-delay:300ms]" />
                          <span className="text-[11px] font-medium text-[#64748B] ml-1">
                            {localModelReady ? 'Thinking locally...' : 'ZOEL is thinking...'}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* DOCKED FLOATING VOICE CAPSULE (Gemini Live / ChatGPT style) */}
              {isVoiceCallMode && voiceVisualMode === 'docked' && (
                <div className="relative z-30 max-w-3xl mx-auto px-4 py-2 rounded-full bg-[#12457F]/95 backdrop-blur-xl border border-sky-400/40 shadow-[0_8px_32px_rgba(18,69,127,0.28)] text-white flex items-center justify-between gap-3 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center gap-2.5 min-w-0 pl-1">
                    <div className="w-6 h-6 rounded-full bg-sky-400/30 flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-sky-200" />
                    </div>
                    <div className="flex items-center gap-1 h-3.5">
                      <span className={`w-1 rounded-full bg-sky-300 transition-all ${voiceCallStatus === 'speaking' ? 'animate-voice-bar-1' : voiceCallStatus === 'listening' ? 'animate-voice-bar-2' : 'h-1 opacity-40'}`} />
                      <span className={`w-1 rounded-full bg-sky-300 transition-all ${voiceCallStatus === 'speaking' ? 'animate-voice-bar-3' : voiceCallStatus === 'listening' ? 'animate-voice-bar-4' : 'h-1 opacity-40'}`} />
                      <span className={`w-1 rounded-full bg-sky-300 transition-all ${voiceCallStatus === 'speaking' ? 'animate-voice-bar-5' : voiceCallStatus === 'listening' ? 'animate-voice-bar-1' : 'h-1 opacity-40'}`} />
                    </div>
                    <span className="text-xs font-bold text-sky-100 truncate">
                      {voiceCallStatus === 'listening'
                        ? 'Listening...'
                        : voiceCallStatus === 'speaking'
                          ? 'ZOEL Speaking...'
                          : voiceCallStatus === 'thinking'
                            ? 'Thinking...'
                            : 'ZOEL Live'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pr-1">
                    <button
                      type="button"
                      onClick={() => setVoiceVisualMode('immersive')}
                      title="Expand Live Voice Screen"
                      className="px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold text-white transition-colors cursor-pointer"
                    >
                      Expand
                    </button>
                    <button
                      type="button"
                      onClick={toggleListening}
                      title={isListening ? 'Mute Mic' : 'Unmute Mic'}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${isListening ? 'bg-rose-500 text-white' : 'bg-white/15 hover:bg-white/25 text-white'
                        }`}
                    >
                      {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-sky-300" />}
                    </button>
                    <button
                      type="button"
                      onClick={endVoiceCallMode}
                      title="End Call"
                      className="w-7 h-7 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <PhoneOff className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessageText(input);
                }}
                className="relative z-10 px-4 sm:px-6 pb-4 pt-2 bg-gradient-to-t from-[#F4F7FB] via-[#F4F7FB]/90 to-transparent shrink-0"
              >
                <div className="max-w-3xl mx-auto space-y-1.5">
                  {/* Active Voice Listening Banner (only in regular non-call mode) */}
                  {!isVoiceCallMode && isListening && (
                    <div className="flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-50 to-sky-50 border border-rose-200 text-xs font-semibold text-rose-800 animate-in fade-in">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        <span>Listening to your voice... Speak now in Hindi or English</span>
                      </div>
                      <button
                        type="button"
                        onClick={toggleListening}
                        className="text-[11px] font-bold text-rose-700 underline cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-2 rounded-full bg-white border border-[#C8D7E8] focus-within:border-[#1E75E8] px-3.5 py-2 shadow-sm transition-colors">
                    <button
                      type="button"
                      onClick={handleCycleLanguage}
                      title={`Language: ${currentLangLabel}`}
                      className="px-2.5 py-1 rounded-full bg-[#F4F7FB] hover:bg-[#E7F0FA] text-[10px] font-bold text-[#12457F] shrink-0 cursor-pointer"
                    >
                      {currentLangLabel}
                    </button>

                    <textarea
                      ref={inputRef}
                      rows={1}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      maxLength={2000}
                      disabled={isLoading || healthStatus === 'quota_exhausted'}
                      placeholder={
                        isListening
                          ? 'Listening to your voice...'
                          : healthStatus === 'quota_exhausted'
                            ? 'Free quota reached...'
                            : 'Ask me anything or click Mic to talk...'
                      }
                      className="flex-1 bg-transparent resize-none border-none outline-none text-xs text-[#172B4D] placeholder:text-[#8FA3B8] max-h-24 leading-relaxed disabled:opacity-60"
                    />

                    <button
                      type="button"
                      onClick={toggleListening}
                      title={isListening ? 'Stop Listening' : 'Speak with Voice'}
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${isListening
                        ? 'bg-rose-500 text-white animate-pulse shadow-sm ring-2 ring-rose-200'
                        : 'bg-[#F4F7FB] hover:bg-[#E7F0FA] text-[#12457F]'
                        }`}
                    >
                      {isListening ? (
                        <MicOff className="w-3.5 h-3.5 animate-bounce" />
                      ) : (
                        <Mic className="w-3.5 h-3.5 text-[#1E75E8]" />
                      )}
                    </button>

                    <button
                      type="submit"
                      disabled={isLoading || !input.trim() || healthStatus === 'quota_exhausted'}
                      aria-label="Send message"
                      className="w-8 h-8 rounded-full bg-gradient-to-r from-[#12457F] to-[#1E75E8] hover:brightness-105 disabled:opacity-35 text-white flex items-center justify-center shrink-0 transition-all cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between px-2 text-[10px] text-[#64748B]">
                    <span>Never share passwords or OTPs</span>
                    <button
                      type="button"
                      onClick={handleSupportAction}
                      className="font-semibold text-[#12457F] hover:underline cursor-pointer"
                    >
                      Need human support?
                    </button>
                  </div>
                </div>
              </form>
            </>
          )}
        </>
      )}
    </div>
  );
};
