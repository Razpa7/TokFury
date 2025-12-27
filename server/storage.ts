import { tiktokEvents } from "@shared/schema";

export interface IStorage {
  // We can keep this simple since we are mainly using sockets
  logEvent(type: string, username: string, data: any): Promise<void>;
}

export class MemStorage implements IStorage {
  // In-memory logging for now, or could just be no-op if we don't need persistence
  async logEvent(type: string, username: string, data: any): Promise<void> {
    console.log(`[${type}] ${username}:`, data);
  }
}

export const storage = new MemStorage();
