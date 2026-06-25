'use client';

import { useEffect, useRef, useState } from 'react';
import { Send, RotateCcw, Loader2, BookOpen, Sparkles } from 'lucide-react';
import { Product, ChatMessage } from '@/types';
import { generateAIResponse } from '@/lib/aiHelper';

interface AIChatBoxProps {
  product: Product;
  /** Pass "compact" for the sidebar/hero version; default is standalone */
  variant?: 'hero' | 'standalone';
}

const SUGGESTED_QUESTIONS = [
  'Tell me the cultural story',
  'What makes this truly special?',
  'Best recipe to start with?',
  'Would this make a meaningful gift?',
  'How is it different from supermarket versions?',
];

function buildWelcome(product: Product): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    content: `I am your AI Cultural Guide for **${product.name}**.\n\nI know this product's history, the traditional methods that make it unlike any mass-produced alternative, the best recipes to cook with it, and what makes it a meaningful gift worth sharing.\n\nAsk me anything — or pick a question below to start exploring.`,
  };
}

function formatMessage(text: string) {
  const lines = text.split('\n');
  return (
    <span>
      {lines.map((line, i) => {
        const parts = line.split(/\*\*(.*?)\*\*/g);
        return (
          <span key={i}>
            {i > 0 && <br />}
            {parts.map((part, pi) =>
              pi % 2 === 1 ? <strong key={pi}>{part}</strong> : part
            )}
          </span>
        );
      })}
    </span>
  );
}

export default function AIChatBox({ product, variant = 'standalone' }: AIChatBoxProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    buildWelcome(product),
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await generateAIResponse(product, trimmed);
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', content: response },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Sorry, I had trouble responding just now. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  const msgAreaHeight = variant === 'hero' ? 'h-72 md:h-80' : 'h-64';

  return (
    <div className="flex flex-col rounded-2xl border border-amber-200 shadow-lg overflow-hidden bg-white">

      {/* Header */}
      <div className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 px-5 py-5">
        {/* Subtle texture */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />

        <div className="relative flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-sm">AI Cultural Guide</h3>
                <span className="bg-amber-500/25 border border-amber-400/30 text-amber-200 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  TasteRoots AI
                </span>
              </div>
              <p className="text-stone-400 text-[11px] mt-0.5">
                History &bull; Culture &bull; Recipes &bull; Stories
              </p>
            </div>
          </div>
          <button
            onClick={() => setMessages([buildWelcome(product)])}
            aria-label="Reset conversation"
            title="Start new conversation"
            className="text-stone-500 hover:text-stone-300 transition-colors p-1 rounded mt-0.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Suggested questions */}
      <div className="px-4 pt-3 pb-2 border-b border-amber-100 bg-amber-50/60">
        <p className="text-[10px] text-stone-400 font-semibold uppercase tracking-wider mb-2">
          Explore this product
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              disabled={loading}
              className="text-[11px] bg-white hover:bg-amber-100 text-amber-900 border border-amber-200 hover:border-amber-400 px-2.5 py-1.5 rounded-full transition-colors disabled:opacity-50 font-medium shadow-sm"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className={`${msgAreaHeight} overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin bg-white`}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 bg-gradient-to-br from-stone-700 to-amber-700 rounded-full flex items-center justify-center text-white mr-2 flex-shrink-0 mt-0.5 shadow-sm">
                <BookOpen className="w-3 h-3" />
              </div>
            )}
            <div
              className={`max-w-[84%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                msg.role === 'user'
                  ? 'bg-amber-600 text-white rounded-tr-sm'
                  : 'bg-stone-50 text-stone-800 border border-stone-200 rounded-tl-sm'
              }`}
            >
              {formatMessage(msg.content)}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start animate-fade-in">
            <div className="w-7 h-7 bg-gradient-to-br from-stone-700 to-amber-700 rounded-full flex items-center justify-center text-white mr-2 flex-shrink-0">
              <BookOpen className="w-3 h-3" />
            </div>
            <div className="bg-stone-50 border border-stone-200 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2 shadow-sm">
              <Loader2 className="w-4 h-4 text-amber-600 animate-spin" />
              <span className="text-xs text-stone-500">Reading the archives...</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-amber-100 bg-stone-50">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about history, recipes, culture..."
            disabled={loading}
            className="flex-1 bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent disabled:opacity-60 transition shadow-sm"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white p-2.5 rounded-xl transition-colors flex-shrink-0 shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-stone-400 mt-1.5 text-center">
          Mock AI &mdash; connect via{' '}
          <code className="font-mono text-stone-500">generateAIResponse()</code> in{' '}
          <code className="font-mono text-stone-500">lib/aiHelper.ts</code>
        </p>
      </div>
    </div>
  );
}
