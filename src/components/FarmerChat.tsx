import {
  AlertTriangle,
  ArrowLeft,
  MessageSquareText,
  PhoneCall,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import type { ChatMessage, Language } from "../types";
import type { UIStrings } from "../data/translations";
import { BrandLogo } from "./BrandLogo";

interface FarmerChatProps {
  language: Language;
  t: UIStrings;
  onBack: () => void;
}

const EXAMPLE_QUESTIONS: { hi: string; en: string }[] = [
  {
    hi: "गेहूं के पत्ते पीले क्यों हो रहे हैं?",
    en: "Why are wheat leaves turning yellow?",
  },
  {
    hi: "धान में कौन-कौन सी बीमारियां हो सकती हैं?",
    en: "What diseases can affect paddy (rice)?",
  },
  {
    hi: "पौधों में कीटों की पहचान कैसे करें?",
    en: "How can I identify pests on plants?",
  },
  {
    hi: "फसल को स्वस्थ कैसे रखें?",
    en: "How do I keep my crop healthy?",
  },
];

function FormattedReply({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 text-sm sm:text-[15px] leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;
        const isBullet = line.startsWith("- ") || line.startsWith("* ") || line.startsWith("• ");
        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-[#15803D] font-bold shrink-0">•</span>
              <span>{line.slice(2).replace(/\*\*/g, "")}</span>
            </div>
          );
        }
        return <p key={idx}>{line.replace(/\*\*/g, "")}</p>;
      })}
    </div>
  );
}

export function FarmerChat({ language, t, onBack }: FarmerChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      role: "assistant",
      text: t.farmerChat.welcomeMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedHistory, setFailedHistory] = useState<ChatMessage[] | null>(null);

  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome") {
        return [{ ...prev[0], text: t.farmerChat.welcomeMessage }];
      }
      return prev;
    });
  }, [t.farmerChat.welcomeMessage]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function requestReply(conversation: ChatMessage[]) {
    setError(null);
    setFailedHistory(null);
    setLoading(true);

    try {
      const apiMessages = conversation
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch("/api/farmer-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiMessages,
          language,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || t.common.errorTitle);
      }
      if (!data?.reply) {
        throw new Error(t.common.errorTitle);
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorTitle);
      setFailedHistory(conversation);
    } finally {
      setLoading(false);
    }
  }

  async function sendMessageText(textToSend: string) {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    await requestReply(nextMessages);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessageText(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessageText(input);
    }
  }

  function handleRetry() {
    if (!failedHistory || loading) return;
    requestReply(failedHistory);
  }

  function handleReset() {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        text: t.farmerChat.welcomeMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setError(null);
    setFailedHistory(null);
    setInput("");
  }

  const replyModeText =
    language === "hi"
      ? "उत्तर की भाषा: सरल हिंदी"
      : "Replying in: Simple English";

  const hasUserMessages = messages.some((m) => m.role === "user");

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] min-h-[40px] mb-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.common.backToHome}</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14261C]">
            {t.farmerChat.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D50] mt-1">{t.farmerChat.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-[#EFF3ED] border border-[#CFD8CE] text-sm font-semibold text-[#14261C] flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{t.farmerChat.clearChat}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Example Questions & Safety Sidebar */}
        <div className="hidden lg:block lg:col-span-4 bg-white border border-[#DDE4DC] rounded-2xl p-5 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#EEF6EF] flex items-center justify-center text-[#15803D] shrink-0">
              <MessageSquareText className="w-4 h-4" />
            </div>
            <h2 className="font-display text-base font-bold text-[#14261C]">
              {t.farmerChat.quickTopicsLabel}
            </h2>
          </div>

          <div className="space-y-2.5">
            {EXAMPLE_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                type="button"
                disabled={loading}
                onClick={() => sendMessageText(language === "hi" ? q.hi : q.en)}
                className="w-full min-h-[52px] text-left px-3.5 py-3 rounded-xl bg-[#F6F8F4] hover:bg-[#EAF4EC] border border-[#DDE4DC] hover:border-[#15803D] transition-colors disabled:opacity-60 flex items-start gap-2.5"
              >
                <span className="font-display text-xs font-bold text-[#15803D] tabular-nums mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <div className="space-y-0.5">
                  <div className="text-sm font-semibold text-[#14261C] leading-snug">{q.hi}</div>
                  {language === "en" && (
                    <div className="text-xs text-[#54685B] leading-snug">{q.en}</div>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-[#EDF1EC] space-y-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#4A5D50] leading-relaxed">
                {t.farmerChat.safetyReminder}
              </p>
            </div>
            <a
              href="tel:18001801551"
              className="min-h-[42px] w-full px-3 py-2 rounded-xl bg-[#EFECE3] hover:bg-[#E5E0D3] border border-[#DDD7C8] text-xs font-bold text-[#14261C] flex items-center justify-center gap-2 transition-colors tabular-nums"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#4A3F35] shrink-0" />
              <span>1800-180-1551</span>
            </a>
          </div>
        </div>

        {/* Modern Messaging Workspace */}
        <div className="lg:col-span-8 bg-white border border-[#DDE4DC] rounded-2xl flex flex-col h-[600px] sm:h-[640px] overflow-hidden">
          {/* Messaging Header */}
          <div className="px-4 sm:px-6 py-3.5 bg-gradient-to-r from-[#0F3D24] to-[#15803D] text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <BrandLogo className="w-9 h-9 shrink-0" />
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-bold leading-tight truncate">
                  {t.brandName}
                </p>
                <p className="text-xs text-[#BBF7D0] truncate">{replyModeText}</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#DCFCE7] whitespace-nowrap shrink-0">
              {language === "hi" ? "हिंदी · EN" : "EN · हिंदी"}
            </span>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#F7F9F5]">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`flex items-center gap-1.5 text-[11px] font-semibold text-[#54685B] mb-1 px-1 ${
                      isUser ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    {isUser ? (
                      <User className="w-3.5 h-3.5 text-[#15803D]" />
                    ) : (
                      <BrandLogo className="w-4 h-4" />
                    )}
                    <span>{isUser ? (language === "hi" ? "आप" : "You") : t.brandName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{msg.timestamp}</span>
                  </div>

                  <div
                    className={`max-w-[92%] sm:max-w-[82%] rounded-2xl px-4 py-3 ${
                      isUser
                        ? "bg-gradient-to-br from-[#15803D] to-[#14532D] text-white rounded-tr-sm"
                        : "bg-white border border-[#DDE4DC] text-[#14261C] rounded-tl-sm"
                    }`}
                  >
                    {isUser ? (
                      <p className="text-sm sm:text-[15px] leading-relaxed">{msg.text}</p>
                    ) : (
                      <FormattedReply text={msg.text} />
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Mobile / Fresh Conversation Example Questions */}
            {!hasUserMessages && !loading && (
              <div className="lg:hidden pt-2 space-y-2.5">
                <p className="text-xs font-bold text-[#4A5D50] px-1">
                  {t.farmerChat.quickTopicsLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {EXAMPLE_QUESTIONS.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendMessageText(language === "hi" ? q.hi : q.en)}
                      className="min-h-[48px] text-left px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#EAF4EC] border border-[#DDE4DC] hover:border-[#15803D] transition-colors flex items-start gap-2"
                    >
                      <span className="text-xs font-bold text-[#15803D] tabular-nums mt-0.5 shrink-0">
                        {idx + 1}.
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#14261C] leading-snug">
                          {q.hi}
                        </div>
                        {language === "en" && (
                          <div className="text-xs text-[#54685B] mt-0.5">{q.en}</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#54685B] mb-1 px-1">
                  <BrandLogo className="w-4 h-4" />
                  <span>{t.brandName}</span>
                </div>
                <div className="bg-white border border-[#DDE4DC] rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-3 text-sm text-[#4A5D50]">
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] animate-bounce" />
                  </span>
                  <span>{t.farmerChat.sending}</span>
                </div>
              </div>
            )}

            {/* Error Banner with Retry */}
            {error && (
              <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#991B1B]">{error}</p>
                </div>
                {failedHistory && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="self-start sm:self-auto min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white border border-[#FCA5A5] text-xs sm:text-sm font-semibold text-[#991B1B] hover:bg-[#FEE2E2] flex items-center gap-1.5 shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t.common.retry}</span>
                  </button>
                )}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Modern Composer Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 sm:p-4 bg-white border-t border-[#DDE4DC] flex items-end gap-2.5"
          >
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.farmerChat.placeholder}
              disabled={loading}
              className="flex-1 min-h-[48px] max-h-28 resize-none px-4 py-3 rounded-xl border border-[#CFD8CE] bg-[#F7F9F5] text-sm sm:text-base text-[#14261C] placeholder:text-[#78897D] focus:outline-2 focus:outline-[#15803D]"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="min-h-[48px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#15803D] to-[#14532D] hover:from-[#166534] hover:to-[#0F3D24] disabled:from-[#B8C7BA] disabled:to-[#B8C7BA] disabled:cursor-not-allowed text-white font-semibold text-sm sm:text-base flex items-center gap-2 transition-all whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>{t.farmerChat.send}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
