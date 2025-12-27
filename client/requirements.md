## Packages
framer-motion | Complex animations for gifts and battle interactions
socket.io-client | Real-time connection to backend for TikTok events
clsx | Utility for constructing className strings conditionally
tailwind-merge | Utility for merging Tailwind classes safely

## Notes
Socket.io connects to / (root namespace)
Events to listen for: tiktok:connected, tiktok:error, tiktok:chat, tiktok:gift, tiktok:like, tiktok:streamEnd
Event to emit: joinStream { username: string }
