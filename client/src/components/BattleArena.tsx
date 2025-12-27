import { motion } from "framer-motion";
import { TrendingUp, Trophy } from "lucide-react";

interface BattleArenaProps {
  likes: number;
  diamonds: number;
}

export function BattleArena({ likes, diamonds }: BattleArenaProps) {
  // Simple "Battle" logic: Calculate dominance based on engagement
  // Weighted score: 1 Diamond = 100 Likes (just for visualization balance)
  const weightedScore = (diamonds * 100) + likes;
  
  // Progress bar logic (0-100%)
  // Since we only track ONE user here (we connect to 1 stream), let's visualize their own "Hype Level"
  // Max hype arbitrarily set for visual effect, e.g., 10000 points
  const maxHype = Math.max(weightedScore * 1.5, 5000); 
  const progress = Math.min((weightedScore / maxHype) * 100, 100);

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Main Score Display */}
      <div className="glass-panel rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden flex-1 border border-primary/20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        
        <motion.div 
          key={weightedScore}
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6 neon-border">
            <Trophy className="w-10 h-10 text-primary" />
          </div>
          
          <h2 className="text-xl text-muted-foreground font-medium uppercase tracking-widest mb-2">Hype Score</h2>
          <div className="text-7xl md:text-8xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 neon-text-cyan">
            {weightedScore.toLocaleString()}
          </div>
        </motion.div>
      </div>

      {/* Progress / Momentum Bar */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
            <TrendingUp className="w-4 h-4" /> 
            Momentum
          </span>
          <span className="text-white font-mono font-bold">{Math.round(progress)}%</span>
        </div>
        
        <div className="h-4 bg-black/50 rounded-full overflow-hidden border border-white/5">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary via-cyan-400 to-white shadow-[0_0_20px_rgba(34,211,238,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 50 }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-3 text-center">
          Gain momentum with Likes and Gifts!
        </p>
      </div>
    </div>
  );
}
