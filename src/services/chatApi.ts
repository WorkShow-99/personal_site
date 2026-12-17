
import api from "./api";
import adminApi from "./adminApi";

import type {
  Conversation,
  ChatMessage,
  MessageListResponse,
  MarkReadResponse,
  SendMessagePayload,
  MessagePaginationParams,
  AdminConversationListResponse,
  AdminConversationFilters,
  UpdateConversationStatusPayload,
} from "../features/chat/chatTypes";


import type {
  MessageReadStatusResponse,
} from "../features/chat/chatTypes";



// ========================================
// USER CHAT API
// ========================================

// Get or create the authenticated user's conversation.
export async function fetchUserConversation(): Promise<Conversation> {
  const response = await api.get<Conversation>("/chat/conversation");
  return response.data;
}


// // Reopen the authenticated user's closed conversation.
// export async function reopenUserConversation(): Promise<Conversation> {
//   const response = await api.patch<Conversation>(
//     "/chat/conversation/reopen"
//   );

//   return response.data;
// }


export async function fetchUserMessageReadStatuses(
  messageIds: number[]
): Promise<MessageReadStatusResponse> {
  const response = await api.post<MessageReadStatusResponse>(
    "/chat/messages/read-status",
    {
      message_ids: messageIds,
    }
  );

  return response.data;
}


// Fetch the authenticated user's messages.
export async function fetchUserMessages(
  params: MessagePaginationParams = {}
): Promise<MessageListResponse> {
  const response = await api.get<MessageListResponse>("/chat/messages", {
    params,
  });

  return response.data;
}

// Send a message as the authenticated user.
export async function sendUserMessage(
  payload: SendMessagePayload
): Promise<ChatMessage> {
  const response = await api.post<ChatMessage>("/chat/messages", payload);
  return response.data;
}

// Mark admin messages as read by the user.
export async function markUserMessagesRead(): Promise<MarkReadResponse> {
  const response = await api.patch<MarkReadResponse>("/chat/messages/read");
  return response.data;
}

// ========================================
// ADMIN CHAT API
// ========================================

// Fetch conversations for the admin inbox.
export async function fetchAdminConversations(
  filters: AdminConversationFilters = {}
): Promise<AdminConversationListResponse> {
  const response = await adminApi.get<AdminConversationListResponse>(
    "/admin/chat/conversations",
    {
      params: filters,
    }
  );

  return response.data;
}

// Fetch messages belonging to a particular conversation.
export async function fetchAdminMessages(
  conversationId: number,
  params: MessagePaginationParams = {}
): Promise<MessageListResponse> {
  const response = await adminApi.get<MessageListResponse>(
    `/admin/chat/conversations/${conversationId}/messages`,
    {
      params,
    }
  );

  return response.data;
}




// Fetch read statuses for messages in a particular conversation.
export async function fetchAdminMessageReadStatuses(
  conversationId: number,
  messageIds: number[]
): Promise<MessageReadStatusResponse> {
  const response = await adminApi.post<MessageReadStatusResponse>(
    `/admin/chat/conversations/${conversationId}/messages/read-status`,
    {
      message_ids: messageIds,
    }
  );

  return response.data;
}
// Send a message as the authenticated admin.
export async function sendAdminMessage(
  conversationId: number,
  payload: SendMessagePayload
): Promise<ChatMessage> {
  const response = await adminApi.post<ChatMessage>(
    `/admin/chat/conversations/${conversationId}/messages`,
    payload
  );

  return response.data;
}

// Mark user messages as read by the admin.
export async function markAdminMessagesRead(
  conversationId: number
): Promise<MarkReadResponse> {
  const response = await adminApi.patch<MarkReadResponse>(
    `/admin/chat/conversations/${conversationId}/messages/read`
  );

  return response.data;
}

// Open or close a conversation.
export async function updateAdminConversationStatus(
  conversationId: number,
  payload: UpdateConversationStatusPayload
): Promise<Conversation> {
  const response = await adminApi.patch<Conversation>(
    `/admin/chat/conversations/${conversationId}/status`,
    payload
  );

  return response.data;
}
