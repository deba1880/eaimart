"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2, Sparkles, GraduationCap } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const WELCOME =
  "Hi! 👋 I'm your eAI Academy course guide. I can help you find the perfect course to level up your skills. What would you like to learn?";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: WELCOME },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setUnread(false);
      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        inputRef.current?.focus();
      }, 50);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const send = async (e?: FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const updated: Message[] = [...messages, { role: "user", content: text }];
    setMessages(updated);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: messages.slice(-6) }),
      });
      const data = await res.json();
      const reply = data.reply ?? "Sorry, something went wrong. Please try again.";
      setMessages([...updated, { role: "assistant", content: reply }]);
      if (!open) setUnread(true);
    } catch {
      setMessages([...updated, { role: "assistant", content: "Connection issue — please try again!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat window */}
      {open && (
        <div
          className="glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col w-80 sm:w-96 animate-slide-up"
          style={{ height: 500 }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-brand-gradient shrink-0">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-sm">eAI Course Assistant</p>
              <p className="text-white/60 text-xs">Course discovery · Always available</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 text-white/60 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-dark-900/80">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-start gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    msg.role === "assistant" ? "bg-brand-gradient" : "bg-white/10 border border-white/10"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <Bot size={13} className="text-white" />
                  ) : (
                    <User size={13} className="text-white/70" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-brand-gradient text-white rounded-tr-sm"
                      : "bg-white/6 text-white/80 rounded-tl-sm border border-white/5"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-brand-gradient flex items-center justify-center shrink-0">
                  <Bot size={13} className="text-white" />
                </div>
                <div className="bg-white/6 border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Disclaimer */}
          <div className="px-4 py-1.5 bg-dark-800/60 border-t border-white/5 shrink-0">
            <p className="text-[10px] text-white/20 flex items-center gap-1 justify-center">
              <GraduationCap size={9} /> Answers about eAI Academy courses only
            </p>
          </div>

          {/* Input */}
          <form onSubmit={send} className="px-3 py-3 bg-dark-800/80 shrink-0">
            <div className="flex gap-2 items-center bg-white/5 rounded-xl border border-white/10 px-3 py-2 focus-within:border-brand-500/50 transition-colors">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our courses…"
                className="flex-1 bg-transparent text-white text-sm placeholder-white/20 outline-none min-w-0"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="w-7 h-7 rounded-lg bg-brand-gradient flex items-center justify-center disabled:opacity-30 transition-opacity shrink-0 hover:shadow-glow-sm"
              >
                {loading ? (
                  <Loader2 size={12} className="text-white animate-spin" />
                ) : (
                  <Send size={12} className="text-white" />
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-brand-gradient shadow-glow-md hover:shadow-glow-lg transition-all flex items-center justify-center relative"
      >
        {open ? (
          <X size={22} className="text-white" />
        ) : (
          <MessageCircle size={22} className="text-white" />
        )}
        {!open && unread && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 border-2 border-dark-900 animate-pulse" />
        )}
      </button>
    </div>
  );
}
