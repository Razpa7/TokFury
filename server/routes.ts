import type { Express } from "express";
import type { Server } from "http";
import { Server as SocketIOServer } from "socket.io";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { WebcastPushConnection } from "tiktok-live-connector";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Basic API route
  app.get(api.status.get.path, (req, res) => {
    res.json({ status: "online" });
  });

  // Socket.io Setup
  const io = new SocketIOServer(httpServer, {
    path: "/socket.io",
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);
    
    let tiktokConnection: WebcastPushConnection | null = null;

    socket.on("joinStream", async (data: any) => {
      // Handle both string and object input
      const username = typeof data === 'string' ? data : data?.username;

      if (!username) {
        socket.emit("tiktok:error", "Username is required");
        return;
      }
      
      console.log(`Socket ${socket.id} requesting to join stream: ${username}`);

      if (tiktokConnection) {
        tiktokConnection.disconnect();
        tiktokConnection = null;
      }

      try {
        tiktokConnection = new WebcastPushConnection(username);

        const state = await tiktokConnection.connect();
        console.log(`Connected to room ${state.roomId}`);
        
        socket.emit("tiktok:connected", { 
          username, 
          roomId: state.roomId,
          roomInfo: state.roomInfo 
        });

        tiktokConnection.on("chat", (data) => socket.emit("tiktok:chat", data));
        tiktokConnection.on("gift", (data) => socket.emit("tiktok:gift", data));
        tiktokConnection.on("like", (data) => socket.emit("tiktok:like", data));
        tiktokConnection.on("member", (data) => socket.emit("tiktok:member", data));

        tiktokConnection.on("streamEnd", () => {
          socket.emit("tiktok:streamEnd", { message: "Stream ended" });
        });

        tiktokConnection.on("error", (err) => {
          console.error("TikTok connection error:", err);
          // Send only the message string to avoid React render objects error
          socket.emit("tiktok:error", err?.message || "Connection error");
        });

        tiktokConnection.on("disconnected", () => {
          socket.emit("tiktok:disconnected");
        });

      } catch (err: any) {
        console.error("Failed to connect to TikTok:", err);
        socket.emit("tiktok:error", err?.message || "Failed to connect to stream. Make sure the user is LIVE.");
        tiktokConnection = null;
      }
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
      if (tiktokConnection) {
        tiktokConnection.disconnect();
        tiktokConnection = null;
      }
    });
  });

  return httpServer;
}
