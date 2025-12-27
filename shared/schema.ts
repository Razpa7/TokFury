import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We don't strictly need a DB for ephemeral battles, but keeping structure standard.
// We will use MemStorage for the user session tracking if needed, 
// or just keep it in the socket state.

export const tiktokEvents = pgTable("tiktok_events", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // 'like', 'chat', 'gift'
  username: text("username").notNull(),
  data: text("data").notNull(), // JSON stringified data
  createdAt: timestamp("created_at").defaultNow(),
});

export const connectSchema = z.object({
  username: z.string().min(1, "Username is required"),
});

export type ConnectRequest = z.infer<typeof connectSchema>;

// Socket Event Types
export interface TikTokState {
  isConnected: boolean;
  error?: string;
  roomInfo?: any;
}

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
}

export interface TikTokChat {
  userId: string;
  uniqueId: string;
  nickname: string;
  comment: string;
  profilePictureUrl: string;
}

export interface TikTokLike {
  userId: string;
  uniqueId: string;
  nickname: string;
  likeCount: number;
  totalLikeCount: number;
  profilePictureUrl: string;
}
