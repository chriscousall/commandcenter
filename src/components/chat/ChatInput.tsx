"use client";

import { useRef } from "react";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled = false }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const value = textareaRef.current?.value.trim();
    if (!value || disabled) return;
    onSend(value);
    if (textareaRef.current) {
      textareaRef.current.value = "";
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  };

  return (
    <div className="flex items-end gap-2 mt-3 pt-3 border-t border-white/5">
      <textarea
        ref={textareaRef}
        rows={1}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        disabled={disabled}
        placeholder="Type a message… (Enter to send)"
        className={cn(
          "flex-1 resize-none rounded-xl bg-white/5 border border-white/10",
          "px-3 py-2.5 text-sm text-slate-200 placeholder:text-slate-600",
          "focus:outline-none focus:border-[#00f5ff]/40",
          "transition-all disabled:opacity-50"
        )}
      />
      <button
        onClick={handleSend}
        disabled={disabled}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-xl shrink-0",
          "bg-[#00f5ff]/10 border border-[#00f5ff]/30 text-[#00f5ff]",
          "hover:bg-[#00f5ff]/20 hover:shadow-neon-sm transition-all",
          "disabled:opacity-40 disabled:cursor-not-allowed"
        )}
        aria-label="Send message"
      >
        <Send className="h-4 w-4" />
      </button>
    </div>
  );
}
