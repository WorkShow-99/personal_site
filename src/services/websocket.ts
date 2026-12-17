import { API_URL } from "./api.ts";

export const USER_CHAT_WS_URL = `${API_URL.replace(
  /^http/,
  "ws"
)}/ws/chat`;


export const ADMIN_CHAT_WS_URL = `${API_URL.replace(
  /^http/,
  "ws"
)}/ws/admin/chat`;


let userChatSocket: WebSocket | null = null;

export function setUserChatSocket(
  socket: WebSocket | null
) {
  userChatSocket = socket;
}

export function disconnectUserChatSocket() {
  if (userChatSocket) {
    userChatSocket.close(1000, "User logged out");
    userChatSocket = null;
  }
}