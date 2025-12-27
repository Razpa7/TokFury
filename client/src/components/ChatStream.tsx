import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare } from "lucide-react";
import type { TikTokChat } from "@/hooks/use-tiktok-socket";

interface ChatStreamProps {
  messages: TikTokChat[];
}

export function ChatStream({ messages }: ChatStreamProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic could go here, but with reverse-list (flex-col-reverse) usually not needed if we want newest at bottom visually or top.
  // Let's stick to newest at top for better visibility without constant scrolling jitter.

  return (
    <div className="glass-panel rounded-2xl h-[600px] flex flex-col overflow-hidden border border-white/5">
      <div className="p-4 border-b border-white/5 bg-white/5 flex items-center gap-2">
        <MessageSquare className="w-4 h-4 text-primary" />
        <h3 className="font-display font-bold text-sm tracking-wide uppercase text-primary">Live Chat</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={`${msg.userId}-${msg.timestamp}-${idx}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-3 group"
            >
              <img 
                src={msg.profilePictureUrl} 
                alt={msg.nickname}
                className="w-8 h-8 rounded-full border border-white/10 object-cover shrink-0" 
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-sm text-white/90 truncate">{msg.nickname}</span>
                </div>
                <p className="text-sm text-white/70 break-words leading-snug">{msg.comment}</p>
              </div>
            </motion.div>
          ))}
          
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
              <MessageSquare className="w-12 h-12 mb-2 stroke-1" />
              <p>Waiting for chat...</p>
            </div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
