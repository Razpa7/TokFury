import { motion } from "framer-motion";
import { Heart, Diamond, Users, User } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface DashboardStatsProps {
  username: string;
  likes: number;
  diamonds: number;
  viewers: number;
  onDisconnect: () => void;
}

export function DashboardStats({ username, likes, diamonds, viewers, onDisconnect }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="col-span-1 md:col-span-4 lg:col-span-1 glass-panel rounded-2xl p-4 flex items-center justify-between border-l-4 border-l-primary"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Connected To</p>
            <h3 className="text-lg font-bold text-white truncate max-w-[120px]">@{username}</h3>
          </div>
        </div>
        <button 
          onClick={onDisconnect}
          className="text-xs font-semibold text-destructive hover:text-destructive/80 hover:underline px-2 py-1"
        >
          Disconnect
        </button>
      </motion.div>

      <StatCard 
        icon={<Heart className="w-5 h-5 fill-secondary text-secondary" />}
        label="Total Likes"
        value={likes}
        color="text-secondary"
        delay={0.1}
      />
      
      <StatCard 
        icon={<Diamond className="w-5 h-5 fill-cyan-400 text-cyan-400" />}
        label="Diamonds"
        value={diamonds}
        color="text-cyan-400"
        delay={0.2}
      />
      
      <StatCard 
        icon={<Users className="w-5 h-5 text-white" />}
        label="Viewers"
        value={viewers}
        color="text-white"
        delay={0.3}
      />
    </div>
  );
}

function StatCard({ icon, label, value, color, delay }: { icon: React.ReactNode, label: string, value: number, color: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel rounded-2xl p-4 flex items-center gap-4"
    >
      <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shadow-inner`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{label}</p>
        <p className={`text-2xl font-display font-bold ${color}`}>
          {formatNumber(value)}
        </p>
      </div>
    </motion.div>
  );
}
