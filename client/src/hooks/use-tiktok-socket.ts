import { useEffect, useState, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { useToast } from "@/hooks/use-toast";

// Types defined in schema but redeclared here for client usage ease
export interface TikTokGift {
  userId: string;
  uniqueId: string;
  nickname: string;
  giftId: number;
  giftName: string;
  diamondCount: number;
  repeatCount: number;
  receiverUserId: string;
  profilePictureUrl: string;
  timestamp: number; 
}

export interface TikTokChat {
  userId: string;
  uniqueId: string;
  nickname: string;
  comment: string;
  profilePictureUrl: string;
  timestamp: number;
}

export interface TikTokLike {
  likeCount: number;
  totalLikeCount: number;
}

interface RoomInfo {
  viewerCount?: number;
  likes?: number;
}

export function useTikTokSocket() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [currentUsername, setCurrentUsername] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  
  // Stream Data State
  const [chatMessages, setChatMessages] = useState<TikTokChat[]>([]);
  const [gifts, setGifts] = useState<TikTokGift[]>([]);
  const [likes, setLikes] = useState<number>(0);
  const [diamonds, setDiamonds] = useState<number>(0);
  const [viewerCount, setViewerCount] = useState<number>(0);

  const { toast } = useToast();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io("/", {
      transports: ["websocket"],
      autoConnect: true,
      reconnection: true,
    });

    socketRef.current = newSocket;
    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const connectToStream = useCallback((username: string) => {
    if (!socketRef.current) return;
    
    // Reset state for new stream
    setChatMessages([]);
    setGifts([]);
    setLikes(0);
    setDiamonds(0);
    setViewerCount(0);
    setConnectionStatus('connecting');
    setCurrentUsername(username);

    socketRef.current.emit("joinStream", { username });
  }, []);

  const disconnectStream = useCallback(() => {
    if (!socketRef.current) return;
    // We can just refresh or emit a leave event if backend supported it
    // For now, client-side reset
    setConnectionStatus('disconnected');
    setCurrentUsername(null);
    socketRef.current.disconnect();
    socketRef.current.connect(); // Reconnect socket to be ready again
  }, []);

  useEffect(() => {
    if (!socket) return;

    const onConnected = (data: any) => {
      console.log("Connected to TikTok stream:", data);
      setIsConnected(true);
      setConnectionStatus('connected');
      toast({
        title: "Connected!",
        description: `Successfully joined ${currentUsername}'s stream.`,
        className: "bg-green-500 border-green-600 text-white",
      });
    };

    const onError = (err: string) => {
      console.error("TikTok Error:", err);
      setConnectionStatus('disconnected');
      setIsConnected(false);
      toast({
        title: "Connection Failed",
        description: err || "Could not connect to TikTok Live.",
        variant: "destructive",
      });
    };

    const onChat = (data: Omit<TikTokChat, 'timestamp'>) => {
      setChatMessages(prev => {
        const newMsg = { ...data, timestamp: Date.now() };
        return [newMsg, ...prev].slice(0, 50); // Keep last 50 messages
      });
    };

    const onGift = (data: Omit<TikTokGift, 'timestamp'>) => {
      setGifts(prev => {
        const newGift = { ...data, timestamp: Date.now() };
        return [newGift, ...prev].slice(0, 50); // Keep last 50 gifts
      });
      setDiamonds(prev => prev + (data.diamondCount * data.repeatCount));
    };

    const onLike = (data: TikTokLike) => {
      setLikes(data.totalLikeCount);
    };

    const onStreamEnd = () => {
      setConnectionStatus('disconnected');
      setIsConnected(false);
      toast({
        title: "Stream Ended",
        description: "The live stream has ended.",
        variant: "default",
      });
    };
    
    const onRoomUser = (data: { viewerCount: number }) => {
        setViewerCount(data.viewerCount);
    };

    socket.on("tiktok:connected", onConnected);
    socket.on("tiktok:error", onError);
    socket.on("tiktok:chat", onChat);
    socket.on("tiktok:gift", onGift);
    socket.on("tiktok:like", onLike);
    socket.on("tiktok:streamEnd", onStreamEnd);
    socket.on("tiktok:roomUser", onRoomUser); // Sometimes provided by connector

    return () => {
      socket.off("tiktok:connected", onConnected);
      socket.off("tiktok:error", onError);
      socket.off("tiktok:chat", onChat);
      socket.off("tiktok:gift", onGift);
      socket.off("tiktok:like", onLike);
      socket.off("tiktok:streamEnd", onStreamEnd);
      socket.off("tiktok:roomUser", onRoomUser);
    };
  }, [socket, currentUsername, toast]);

  return {
    connectToStream,
    disconnectStream,
    connectionStatus,
    currentUsername,
    chatMessages,
    gifts,
    likes,
    diamonds,
    viewerCount
  };
}
