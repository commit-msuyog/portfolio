import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Sparkles, CornerDownLeft } from 'lucide-react';
import { TerminalMessage } from '../types';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TerminalModal({ isOpen, onClose }: TerminalModalProps) {
  const [messages, setMessages] = useState<TerminalMessage[]>([
    {
      id: '1',
      type: 'system',
      content:
        'SUYOG VERMA // PORTFOLIO INTELLIGENCE ENGINE\nConnected to portfolio knowledge base. Ask anything or try commands: `projects`, `c++`, `prehier`, `vision`, `contact`, `help`.',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleCommand = async (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const userMsg: TerminalMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    const lower = trimmed.toLowerCase();
    if (lower === 'clear') {
      setMessages([]);
      return;
    }
    if (lower === 'help') {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: `AVAILABLE COMMANDS:
• projects : Summarize featured machine learning & vision systems
• c++      : Inspect nlohmann/json and Soup C++ systems work
• prehier  : Deep dive into the vector interview evaluation engine
• vision   : Video triage pipeline and YOLOv8 / SORT tracking details
• shap     : Explainable credit risk model & feature attributions
• contact  : Email, location, and internship availability
• clear    : Clear terminal buffer
Or simply type any natural language question!`,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed }),
      });
      const data = await res.json();
      const reply = data.reply || 'No output received from inference engine.';

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: reply,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content:
            'Suyog Verma is a B.Tech CSE (AI/ML) engineer specializing in deterministic AI architectures and C++ systems. Direct contact: suyogverma0057@gmail.com.',
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    'Explain C++ contributions',
    'How does PREHIER work?',
    'What is your design philosophy?',
    'Available for internships?',
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1917]/60 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Talk to Suyog's Portfolio AI"
    >
      <div
        className="w-full max-w-3xl rounded-[26px] border-[3px] border-[#1A1917] bg-[#FFFBF2] text-[#1A1917] shadow-[8px_8px_0px_#1A1917] flex flex-col h-[84vh] max-h-[740px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#1A1917] bg-[#FFE066] px-4 sm:px-5 py-3 select-none">
          <div className="flex items-center gap-2.5">
            <span className="h-3 w-3 rounded-full border border-[#1A1917] bg-[#FF5C35] inline-block" />
            <span className="h-3 w-3 rounded-full border border-[#1A1917] bg-[#B8F255] inline-block" />
            <span className="h-3 w-3 rounded-full border border-[#1A1917] bg-[#2E5BFF] inline-block" />
            <span className="ml-1 font-display text-sm font-bold flex items-center gap-1.5">
              <TerminalIcon className="h-4 w-4 text-[#2E5BFF]" />
              Ask Suyog&apos;s AI Lab
            </span>
          </div>

          <button
            onClick={onClose}
            data-cursor="CLOSE"
            aria-label="Close AI chat"
            className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1A1917] bg-white px-2.5 py-1 font-mono text-xs font-bold hover:bg-[#FF5C35] hover:text-white transition-colors"
          >
            <X className="h-3.5 w-3.5" />
            <span>ESC</span>
          </button>
        </div>

        {/* Quick prompt chips */}
        <div className="flex items-center gap-2 overflow-x-auto border-b-2 border-dashed border-[#D7D0C1] bg-white px-4 py-2.5 text-xs select-none">
          <span className="font-mono text-[10px] font-bold text-[#5C5852] uppercase whitespace-nowrap">
            TRY:
          </span>
          {samplePrompts.map((p) => (
            <button
              key={p}
              onClick={() => handleCommand(p)}
              data-cursor="RUN"
              className="whitespace-nowrap rounded-full border border-[#1A1917] bg-[#FFF8D6] px-3 py-1 font-mono text-[11px] font-semibold text-[#1A1917] hover:bg-[#B8F255] transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Chat / Terminal Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 font-mono text-xs sm:text-[13px] leading-relaxed">
          {messages.map((m) => (
            <div key={m.id}>
              {m.type === 'system' && (
                <div className="rounded-2xl border-2 border-[#1A1917] bg-[#D8C7FF]/55 p-3.5 text-xs text-[#1A1917] whitespace-pre-wrap">
                  {m.content}
                </div>
              )}
              {m.type === 'user' && (
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl border-2 border-[#1A1917] bg-[#2E5BFF] px-4 py-2.5 text-white shadow-[3px_3px_0px_#1A1917]">
                    <div className="font-sans font-semibold">{m.content}</div>
                    <div className="text-[10px] text-white/70 mt-1 text-right">{m.timestamp}</div>
                  </div>
                </div>
              )}
              {m.type === 'assistant' && (
                <div className="flex justify-start">
                  <div className="max-w-[90%] rounded-2xl border-2 border-[#1A1917] bg-white p-4 text-[#1A1917] shadow-[3px_3px_0px_#1A1917] whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {m.content}
                  </div>
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1A1917] bg-[#FFE066] px-3.5 py-1.5 text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 animate-spin" />
              <span>Thinking through Suyog&apos;s portfolio knowledge base...</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
          }}
          className="border-t-2 border-[#1A1917] bg-white p-3 sm:p-4 flex items-center gap-2.5"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about systems work, C++ PRs, PreHier, or type 'help'..."
            className="flex-1 rounded-xl border-2 border-[#1A1917] bg-[#FFFBF2] px-3.5 py-2.5 text-xs sm:text-sm text-[#1A1917] placeholder:text-[#5C5852] focus:outline-none focus:ring-2 focus:ring-[#2E5BFF] font-mono"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            data-cursor="SUBMIT"
            aria-label="Send message"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1A1917] bg-[#FF5C35] px-4 py-2.5 font-display text-sm font-bold text-white shadow-[3px_3px_0px_#1A1917] hover:bg-[#2E5BFF] disabled:opacity-40 transition-colors"
          >
            <span>Send</span>
            <CornerDownLeft className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
