import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Sparkles,
  Send,
  Zap,
  BookOpen,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Bot,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { studyAiService } from '../../services/studyAiService';
import { TeachMeModal } from './TeachMeModal';

interface Message {
  id: string;
  sender: 'user' | 'tutor';
  textEn: string;
  textTa?: string;
  timestamp: string;
  source?: 'GROQ_AI' | 'GEMINI' | 'FALLBACK';
  latencyMs?: number;
  mnemonic?: string;
  keyPoints?: string[];
}

interface ContextAwareAiTutorProps {
  isOpen?: boolean;
  onClose?: () => void;
  overrideContext?: {
    subject?: string;
    unit?: string;
    topic?: string;
  };
}

export const ContextAwareAiTutor: React.FC<ContextAwareAiTutorProps> = ({
  isOpen,
  onClose,
  overrideContext,
}) => {
  const {
    activeSubjectId,
    activeTopicId,
    mistakes,
    uiLanguage,
  } = useApp();
  const isTamil = uiLanguage === 'ta';

  // Internal state when used uncontrolled (e.g. persistent floating button)
  const [internalOpen, setInternalOpen] = useState(false);
  const effectiveIsOpen = isOpen !== undefined ? isOpen : internalOpen;

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
    setInternalOpen(false);
  };

  // Resolve human-readable active context
  const resolvedSubject = overrideContext?.subject || (activeSubjectId ? activeSubjectId.replace(/-/g, ' ') : 'Indian Polity');
  const resolvedUnit = overrideContext?.unit || 'Unit 4';
  const resolvedTopic = overrideContext?.topic || (activeTopicId ? activeTopicId.replace(/-/g, ' ') : 'Constitutional Remedies (Article 32)');

  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTeachMeOpen, setIsTeachMeOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize contextual greeting when opened
  useEffect(() => {
    if (!effectiveIsOpen) return;

    const topicMistakesCount = mistakes?.filter(
      (m) => m.topicId?.toLowerCase() === activeTopicId?.toLowerCase() || (m.topicTitleEn && resolvedSubject && m.topicTitleEn.toLowerCase().includes(resolvedSubject.toLowerCase()))
    ).length || 0;

    const initialGreeting: Message = {
      id: 'greeting-msg',
      sender: 'tutor',
      textEn: `Hello! I see you are studying **${resolvedTopic}** in **${resolvedSubject}**. ${
        topicMistakesCount > 0
          ? `I noticed you encountered ${topicMistakesCount} question trap(s) here recently — let's master them together.`
          : 'I am ready to explain concepts, clarify question traps, or generate quick drills.'
      }`,
      textTa: `வணக்கம்! நீங்கள் இப்போது **${resolvedSubject}** பாடத்தில் **${resolvedTopic}** படித்துக் கொண்டிருக்கிறீர்கள். உங்களுக்கு ஏதேனும் சந்தேகங்கள் இருந்தால் உடனடியாகக் கேளுங்கள்.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      source: 'GROQ_AI',
      latencyMs: 120,
    };

    setMessages([initialGreeting]);
  }, [effectiveIsOpen, activeSubjectId, activeTopicId, resolvedSubject, resolvedTopic]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!effectiveIsOpen) {
    return null;
  }

  const handleSend = async (queryText?: string) => {
    const q = (queryText || inputQuery).trim();
    if (!q || loading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      textEn: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    try {
      const explanation = await studyAiService.explainTopic(q, {
        subject: resolvedSubject,
        unit: resolvedUnit,
        topic: resolvedTopic,
      });

      const tutorReply: Message = {
        id: `tutor-${Date.now()}`,
        sender: 'tutor',
        textEn: explanation.quickExplanationEn,
        textTa: explanation.quickExplanationTa,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'GROQ_AI',
        latencyMs: explanation.latencyMs,
        mnemonic: explanation.mnemonic,
        keyPoints: explanation.keyTakeaways,
      };

      setMessages((prev) => [...prev, tutorReply]);
    } catch (err) {
      console.warn('[ContextAwareAiTutor] send error:', err);
      const fallbackReply: Message = {
        id: `tutor-err-${Date.now()}`,
        sender: 'tutor',
        textEn: `${q} in ${resolvedSubject} is a key syllabus principle. Always check the primary definition and beware of distractor options swapping causes and effects.`,
        textTa: `இக்கோட்பாட்டின் அடிப்படை வரைமுறையை தெளிவாக நினைவில் கொள்வது முக்கியமாகும்.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'FALLBACK',
        latencyMs: 15,
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickChip = (promptSnippet: string) => {
    handleSend(`${promptSnippet} for "${resolvedTopic}"`);
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-tutor-title"
      >
        <div
          className="codedex-card-raised w-full sm:max-w-md bg-[#0E1424] border-[3px] border-black rounded-t-2xl sm:rounded-2xl shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col h-[85vh] sm:h-[80vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 border-b-2 border-black bg-[#151C33] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FFC759] border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000]">
                <Bot size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 id="ai-tutor-title" className="text-xs font-black text-white uppercase tracking-wider">
                    {isTamil ? 'அஸ்பயர் AI படிப்புத் துணைவன்' : 'AspireAI Context Tutor'}
                  </h3>
                  <span className="codedex-pill bg-[#3BCA6D] text-black text-[9px] font-black px-1.5 py-0.5 flex items-center gap-1">
                    <Zap size={9} /> &lt;300ms Groq
                  </span>
                </div>
                {/* Active Context Tag */}
                <div className="flex items-center gap-1.5 text-[10px] text-slate-300">
                  <BookOpen size={11} className="text-[#FFC759]" />
                  <span className="truncate max-w-[200px]">{resolvedSubject} → {resolvedTopic}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="codedex-btn codedex-btn-dark p-1.5 rounded-lg text-slate-300 hover:text-white cursor-pointer"
              aria-label="Close AI Tutor"
            >
              <X size={18} />
            </button>
          </div>

          {/* Active Context Banner */}
          <div className="px-4 py-2 bg-[#0B101E] border-b-2 border-black flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-[#3BCA6D] animate-pulse" />
              <span>Context: <strong className="text-white capitalize">{resolvedTopic}</strong></span>
            </div>
            <button
              onClick={() => setIsTeachMeOpen(true)}
              className="text-[10px] font-black text-[#FFC759] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Sparkles size={11} />
              <span>{isTamil ? 'கற்றுக்கொடு முறை' : 'Teach Me'}</span>
            </button>
          </div>

          {/* Quick Smart Suggestion Chips */}
          <div className="px-3 py-2 bg-[#0E1424] border-b-2 border-black flex gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => handleQuickChip('Explain in simple terms')}
              className="codedex-btn codedex-btn-dark px-2.5 py-1 rounded-full text-[10px] text-slate-200 hover:text-white flex-shrink-0"
            >
              💡 {isTamil ? 'எளிய விளக்கம்' : 'Explain simply'}
            </button>
            <button
              onClick={() => handleQuickChip('What are common exam traps')}
              className="codedex-btn codedex-btn-dark px-2.5 py-1 rounded-full text-[10px] text-slate-200 hover:text-white flex-shrink-0"
            >
              ⚠️ {isTamil ? 'தேர்வுப் பொறிகள்' : 'Exam traps'}
            </button>
            <button
              onClick={() => handleQuickChip('Give me a memorable mnemonic')}
              className="codedex-btn codedex-btn-dark px-2.5 py-1 rounded-full text-[10px] text-slate-200 hover:text-white flex-shrink-0"
            >
              🧠 {isTamil ? 'நினைவுச் சுருக்கம்' : 'Mnemonic'}
            </button>
            <button
              onClick={() => handleQuickChip('Generate a 2-mark question')}
              className="codedex-btn codedex-btn-dark px-2.5 py-1 rounded-full text-[10px] text-slate-200 hover:text-white flex-shrink-0"
            >
              📝 {isTamil ? '2-மதிப்பெண் வினா' : '2-Mark Drill'}
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3 rounded-xl max-w-[88%] text-xs leading-relaxed space-y-1.5 border-2 border-black shadow-[3px_3px_0px_#000] ${
                    m.sender === 'user'
                      ? 'bg-[#FFC759] text-black font-bold rounded-tr-xs'
                      : 'bg-[#151C33] text-slate-200 rounded-tl-xs'
                  }`}
                >
                  <p>{m.textEn}</p>
                  {m.textTa && (
                    <p className="font-tamil text-[11px] text-gray-300 pt-1 border-t border-white/10">
                      {m.textTa}
                    </p>
                  )}

                  {/* Optional Mnemonic Box */}
                  {m.mnemonic && (
                    <div className="p-2 rounded bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/30 text-[11px] text-amber-200 mt-2">
                      <strong>Mnemonic:</strong> {m.mnemonic}
                    </div>
                  )}

                  {/* Optional Key Takeaway Bullets */}
                  {m.keyPoints && m.keyPoints.length > 0 && (
                    <ul className="space-y-1 pt-1 text-[11px] text-gray-300">
                      {m.keyPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-1.5">
                          <CheckCircle2 size={12} className="text-[var(--accent-gold)] mt-0.5 flex-shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-1 px-1 text-[9px] text-gray-500">
                  <span>{m.timestamp}</span>
                  {m.latencyMs && <span>· {m.latencyMs}ms</span>}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#151C33] border-2 border-black shadow-[3px_3px_0px_#000] text-xs text-slate-200 w-fit">
                <div className="w-3.5 h-3.5 border-2 border-[#FFC759] border-t-transparent rounded-full animate-spin" />
                <span>{isTamil ? 'சிந்திக்கிறது...' : 'Analyzing concept via Groq...'}</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 border-t-2 border-black bg-[#151C33]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder={
                  isTamil
                    ? `${resolvedTopic} பற்றி கேள்...`
                    : `Ask about ${resolvedTopic}...`
                }
                className="flex-1 bg-[#0B101E] border-2 border-black focus:border-[#FFC759] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 outline-none transition-all shadow-[2px_2px_0px_#000]"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim() || loading}
                className="codedex-btn codedex-btn-gold p-2.5 rounded-xl text-black disabled:opacity-30 cursor-pointer"
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Teach Me Sub-Modal */}
      {isTeachMeOpen && (
        <TeachMeModal
          concept={resolvedTopic}
          subject={resolvedSubject}
          unit={resolvedUnit}
          topic={resolvedTopic}
          isOpen={isTeachMeOpen}
          onClose={() => setIsTeachMeOpen(false)}
        />
      )}
    </>
  );
};
