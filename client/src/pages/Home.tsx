import { useTikTokSocket } from "@/hooks/use-tiktok-socket";
import { ConnectCard } from "@/components/ConnectCard";
import { DashboardStats } from "@/components/DashboardStats";
import { ChatStream } from "@/components/ChatStream";
import { GiftStream } from "@/components/GiftStream";
import { BattleArena } from "@/components/BattleArena";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const {
    connectToStream,
    disconnectStream,
    connectionStatus,
    currentUsername,
    chatMessages,
    gifts,
    likes,
    diamonds,
    viewerCount
  } = useTikTokSocket();

  return (
    <div className="min-h-screen w-full text-foreground p-4 md:p-8 relative">
      <AnimatePresence mode="wait">
        {connectionStatus === 'disconnected' || connectionStatus === 'connecting' ? (
          <motion.div 
            key="connect"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-[80vh] flex flex-col items-center justify-center"
          >
            <ConnectCard 
              onConnect={connectToStream} 
              isLoading={connectionStatus === 'connecting'} 
            />
          </motion.div>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-7xl mx-auto space-y-6"
          >
            {/* Header Stats */}
            <DashboardStats 
              username={currentUsername || 'Unknown'} 
              likes={likes}
              diamonds={diamonds}
              viewers={viewerCount}
              onDisconnect={disconnectStream}
            />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
              
              {/* Left Column: Chat */}
              <div className="lg:col-span-3 order-2 lg:order-1">
                <ChatStream messages={chatMessages} />
              </div>

              {/* Center Column: Battle Arena */}
              <div className="lg:col-span-6 order-1 lg:order-2 h-[400px] lg:h-full">
                <BattleArena likes={likes} diamonds={diamonds} />
              </div>

              {/* Right Column: Gifts */}
              <div className="lg:col-span-3 order-3 lg:order-3">
                <GiftStream gifts={gifts} />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
