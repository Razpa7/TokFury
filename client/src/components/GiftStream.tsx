import { motion, AnimatePresence } from "framer-motion";
import { Gift } from "lucide-react";
import type { TikTokGift } from "@/hooks/use-tiktok-socket";

interface GiftStreamProps {
  gifts: TikTokGift[];
}

export function GiftStream({ gifts }: GiftStreamProps) {
  return (
    <div className="glass-panel rounded-2xl h-[600px] flex flex-col overflow-hidden border border-white/5">
      <div className="p-4 border-b border-white/5 bg-white/5 flex items-center gap-2">
        <Gift className="w-4 h-4 text-secondary" />
        <h3 className="font-display font-bold text-sm tracking-wide uppercase text-secondary">Gift Activity</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        <AnimatePresence initial={false}>
          {gifts.map((gift, idx) => (
            <motion.div
              key={`${gift.userId}-${gift.timestamp}-${idx}`}
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              className="relative overflow-hidden rounded-xl bg-gradient-to-r from-secondary/10 to-transparent p-3 border border-secondary/20"
            >
              <div className="flex items-center gap-3 relative z-10">
                <div className="relative">
                  <img 
                    src={gift.profilePictureUrl} 
                    alt={gift.nickname}
                    className="w-10 h-10 rounded-full border-2 border-secondary object-cover" 
                  />
                  <div className="absolute -bottom-1 -right-1 bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                    x{gift.repeatCount}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-white truncate">
                    {gift.nickname}
                  </p>
                  <p className="text-xs text-secondary-foreground/80">
                    Sent <span className="font-bold text-secondary">{gift.giftName}</span>
                  </p>
                </div>

                <div className="flex flex-col items-end">
                  <span className="text-lg font-display font-bold text-secondary flex items-center gap-1">
                     💎 {gift.diamondCount * gift.repeatCount}
                  </span>
                </div>
              </div>
              
              {/* Shine effect */}
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
              />
            </motion.div>
          ))}

          {gifts.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
              <Gift className="w-12 h-12 mb-2 stroke-1" />
              <p>Waiting for gifts...</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
