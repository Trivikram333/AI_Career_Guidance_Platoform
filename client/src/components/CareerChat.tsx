import React, { useEffect, useRef, useState } from 'react';
import {
  Send,
  Sparkles,
  PlusCircle,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Clock,
  Target,
  UserCog,
  Compass,
  Layers,
} from 'lucide-react';
import { RoleSelector } from './RoleSelector';
import type { ChatMessage, LearningPath, RoleCatalogItem, UserProfile } from '../types';

interface CareerChatProps {
  messages: ChatMessage[];
  profile: UserProfile;
  roles: RoleCatalogItem[];
  activePaths: LearningPath[];
  sending: boolean;
  onSendMessage: (text: string) => Promise<void>;
  onStartPath: (roadmap: LearningPath) => Promise<void>;
  onGoToPaths: () => void;
  onOpenProfile: () => void;
}

function renderFormattedLine(line: string, idx: number, isUser: boolean) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p key={idx} className={line.trim() === '' ? 'h-2' : 'leading-relaxed'}>
      {parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong
              key={pIdx}
              className={`font-semibold ${isUser ? 'text-white' : 'text-slate-900 dark:text-white'}`}
            >
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={pIdx}>{part}</React.Fragment>;
      })}
    </p>
  );
}

export const CareerChat: React.FC<CareerChatProps> = ({
  messages,
  profile,
  roles,
  activePaths,
  sending,
  onSendMessage,
  onStartPath,
  onGoToPaths,
  onOpenProfile,
}) => {
  const [input, setInput] = useState('');
  const [pickedRole, setPickedRole] = useState('');
  const [startingId, setStartingId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || sending) return;
    setInput('');
    await onSendMessage(trimmed);
  };

  const handleChipClick = async (text: string) => {
    if (sending) return;
    await onSendMessage(text);
  };

  const handleStartClick = async (roadmap: LearningPath) => {
    setStartingId(roadmap.id);
    try {
      await onStartPath(roadmap);
    } finally {
      setStartingId(null);
    }
  };

  const isPathStarted = (roleTitle: string) =>
    activePaths.some((p) => p.roleTitle.toLowerCase() === roleTitle.toLowerCase());

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950">
      {/* Top Profile Context Bar */}
      <header className="px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            AI Career Companion & Roadmap Builder
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Describe what you want to do, clarify career doubts, or ask for a roadmap for any role.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="w-60 sm:w-64">
            <RoleSelector
              roles={roles}
              value={pickedRole}
              compact
              placeholder="Browse 14+ roles for roadmap..."
              onChange={(role) => {
                setPickedRole(role);
                handleChipClick(`Give me a roadmap for ${role}`);
              }}
            />
          </div>

          <button
            type="button"
            onClick={onOpenProfile}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer"
          >
            <UserCog className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>
              {profile.name ? profile.name : 'Set Your Details'}
              {profile.targetRole ? ` · ${profile.targetRole}` : ''}
            </span>
          </button>
        </div>
      </header>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-6">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const alreadyStarted = msg.roadmap ? isPathStarted(msg.roadmap.roleTitle) : false;

          return (
            <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-3xl rounded-2xl px-4 py-3.5 text-sm ${
                  isUser
                    ? 'bg-indigo-600 text-white rounded-br-sm shadow-md shadow-indigo-600/15'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-bl-sm shadow-sm w-full'
                }`}
              >
                <div className="space-y-1">
                  {msg.content.split('\n').map((line, idx) => renderFormattedLine(line, idx, isUser))}
                </div>

                {/* Suggested Roles Pills */}
                {!isUser && msg.suggestedRoles?.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      Explore Recommended Roles
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {msg.suggestedRoles.map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => handleChipClick(`Give me a roadmap for ${role}`)}
                          className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:hover:bg-indigo-500/25 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-200 text-xs font-semibold transition cursor-pointer"
                        >
                          Generate {role} Roadmap →
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interactive Roadmap Card with "Start this path" button */}
                {!isUser && msg.roadmap && (
                  <div className="mt-4 rounded-2xl bg-slate-50 dark:bg-slate-950/90 border border-indigo-200 dark:border-indigo-500/30 p-4 space-y-3.5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-600 dark:text-indigo-300 uppercase tracking-wider">
                          <Target className="w-3.5 h-3.5" />
                          Personalized Role Roadmap
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                          {msg.roadmap.roleTitle}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{msg.roadmap.overview}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                          <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          {msg.roadmap.timelineWeeks} weeks
                        </span>
                        {alreadyStarted ? (
                          <button
                            type="button"
                            onClick={onGoToPaths}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-600/20 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-200 dark:hover:bg-emerald-600/30 transition cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Added · Open Path
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={startingId === msg.roadmap.id}
                            onClick={() => handleStartClick(msg.roadmap!)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-indigo-600/25 transition cursor-pointer"
                          >
                            <PlusCircle className="w-4 h-4" />
                            {startingId === msg.roadmap.id ? 'Adding...' : 'Start this path'}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Skill Gap Breakdown */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/5 border border-emerald-200 dark:border-emerald-500/20">
                        <span className="font-bold text-emerald-800 dark:text-emerald-300 block mb-1">
                          Matched Skills ({msg.roadmap.matchedSkills.length})
                        </span>
                        <span className="text-slate-700 dark:text-slate-300">
                          {msg.roadmap.matchedSkills.length > 0
                            ? msg.roadmap.matchedSkills.join(', ')
                            : 'None matched yet — great starting point!'}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20">
                        <span className="font-bold text-amber-800 dark:text-amber-300 block mb-1">
                          Skill Gaps to Build ({msg.roadmap.skillGaps.length})
                        </span>
                        <span className="text-slate-700 dark:text-slate-300">
                          {msg.roadmap.skillGaps.join(', ')}
                        </span>
                      </div>
                    </div>

                    {/* Stack / Job-Market Recommendation Preview */}
                    {msg.roadmap.stackAdvisory && (
                      <div className="p-3 rounded-xl bg-indigo-50/80 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/25 space-y-1.5 text-xs">
                        <div className="font-bold text-indigo-800 dark:text-indigo-200 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5" />
                          Job-Market Stack Advisory (Pick One — Don&apos;t Learn All)
                        </div>
                        <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                          {msg.roadmap.stackAdvisory.guidanceNote}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {msg.roadmap.stackAdvisory.options.map((opt) => (
                            <span
                              key={opt.name}
                              className={`text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${
                                opt.recommended
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              {opt.name}
                              {opt.recommended ? ' ★ Recommended' : ''}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 4 Modules Preview */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {msg.roadmap.modules.map((mod, idx) => (
                        <div
                          key={mod.id}
                          className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/90 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 text-[11px] text-indigo-600 dark:text-indigo-300 font-semibold">
                              <span>{mod.weeks}</span>
                              <span className="text-slate-500 dark:text-slate-400">Pass ≥ {mod.passPercentage}%</span>
                            </div>
                            <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">{mod.title}</div>
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                            {idx === 0 ? 'Unlocked immediately' : 'Unlocks after prior test'} · Free, Budget & Paid guides
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Doubt Clarifications Quick Chips */}
                {!isUser && msg.clarifications?.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                      Possible doubt clarifications & follow-ups:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.clarifications.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleChipClick(chip)}
                          className="text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 dark:bg-slate-950 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 hover:text-indigo-700 dark:text-slate-300 dark:hover:text-white transition cursor-pointer"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {sending && (
          <div className="flex items-start">
            <div className="rounded-2xl rounded-bl-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-xs text-slate-500 dark:text-slate-400 animate-pulse">
              Analyzing your profile, skill gaps, and generating personalized guidance...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-4xl mx-auto flex gap-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tell me what role you want (e.g., 'Roadmap for Backend Engineer') or ask any doubt..."
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-2 transition shadow-sm cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </form>
    </div>
  );
};
