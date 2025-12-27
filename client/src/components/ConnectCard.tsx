import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Radio } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ConnectCardProps {
  onConnect: (username: string) => void;
  isLoading: boolean;
}

export function ConnectCard({ onConnect, isLoading }: ConnectCardProps) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onConnect(username.trim());
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="glass-panel rounded-3xl p-8 relative overflow-hidden group">
        {/* Animated Background Elements */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 blur-3xl rounded-full group-hover:bg-primary/30 transition-all duration-500" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/20 blur-3xl rounded-full group-hover:bg-secondary/30 transition-all duration-500" />
        
        <div className="relative z-10 text-center space-y-6">
          <div className="w-20 h-20 bg-background/50 rounded-2xl mx-auto flex items-center justify-center border border-white/10 shadow-inner">
            <Radio className={`w-10 h-10 ${isLoading ? 'text-primary animate-pulse' : 'text-white'}`} />
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-secondary">
              TikTok Battle
            </h1>
            <p className="text-muted-foreground text-lg">
              Connect to any live stream to visualize chat, gifts, and likes in real-time.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter TikTok @username..." 
                className="pl-12 h-14 rounded-xl bg-black/20 border-white/10 text-lg focus:border-primary/50 focus:ring-primary/20 transition-all"
                disabled={isLoading}
              />
            </div>
            
            <Button 
              type="submit" 
              disabled={isLoading || !username}
              className="w-full h-14 rounded-xl text-lg font-bold bg-gradient-to-r from-primary to-primary/80 hover:to-primary text-black shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              {isLoading ? "Connecting..." : "Start Tracking"}
            </Button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
