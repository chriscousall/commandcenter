"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { MessageBubble, type Message } from "./MessageBubble";
import { ChatInput } from "./ChatInput";
import { NeonBadge } from "@/components/ui/NeonBadge";

const PLACEHOLDER_REPLIES = [
  "I'm a placeholder assistant. LLM integration coming soon!",
  "That's an interesting question. I'd love to help once I'm connected to an LLM.",
  "Command Center chat is warming up. Stay tuned for real AI responses!",
  "Message received! I'm just a demo for now, but the real thing is on its way.",
  "Great message! I'll be able to respond intelligently once integrated with Claude.",
];

function getPlaceholderReply(): string {
  return PLACEHOLDER_REPLIES[Math.floor(Math.random() * PLACEHOLDER_REPLIES.length)];
}

const INITIAL_MESSAGE: Message = {
  id: "init",
  role: "assistant",
  content: "Welcome to Command Center! I'm your AI assistant (placeholder). LLM integration coming soon.",
  timestamp: new Date(),
};

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (content: string) => {
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: getPlaceholderReply(),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 500 + Math.random() * 800);
  };

  return (
    <GlassCard
      title="Assistant"
      titleIcon={<MessageSquare className="h-3.5 w-3.5" />}
      neonAccent="purple"
      hero
      className="flex flex-col h-full"
    >
      <div className="flex items-center gap-2 mb-3">
        <NeonBadge variant="purple">
          <Sparkles className="h-2.5 w-2.5" />
          placeholder
        </NeonBadge>
      </div>

      <div
        ref={scrollRef}
        className="flex flex-col gap-3 overflow-y-auto flex-1 min-h-[400px] max-h-[65vh] pr-1"
      >
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isTyping && (
          <div className="flex items-start">
            <div className="bg-[#bf5fff]/10 border border-[#bf5fff]/20 rounded-2xl rounded-tl-sm px-3.5 py-2.5">
              <div className="flex gap-1 items-center h-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#bf5fff]/60 animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#bf5fff]/60 animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#bf5fff]/60 animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <ChatInput onSend={handleSend} disabled={isTyping} />
    </GlassCard>
  );
}
