
export type ConversationStatus = "open" | "closed";

export type MessageSenderType = "user" | "admin";

export interface Conversation {
  id: number;
  user_id: number;
  status: ConversationStatus;
  last_message_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: number;
  conversation_id: number;
  sender_id: number;
  sender_type: MessageSenderType;
  content: string;
  read_at: string | null;
  created_at: string;
}

export interface MessageListResponse {
  messages: ChatMessage[];
  has_more: boolean;
}

export interface MarkReadResponse {
  updated: number;
}

export interface SendMessagePayload {
  content: string;
}

export interface MessagePaginationParams {
  before_id?: number;
  after_id?: number;
  limit?: number;
}

export interface AdminConversation {
  conversation_id: number;
  user_id: number;
  user_name: string;
  user_email: string;
  status: ConversationStatus;
  last_message: string | null;
  last_message_id: number | null;
  last_message_sender: MessageSenderType | null;
  last_message_at: string | null;
  unread_count: number;
}

export interface AdminConversationListResponse {
  total: number;
  skip: number;
  limit: number;
  conversations: AdminConversation[];
}

export interface AdminConversationFilters {
  search?: string;
  unread_only?: boolean;
  include_empty?: boolean;
  status?: ConversationStatus;
  skip?: number;
  limit?: number;
}

export interface UpdateConversationStatusPayload {
  status: ConversationStatus;
}




export interface MessageReadStatus {
  id: number;
  read_at: string | null;
}

export interface MessageReadStatusResponse {
  messages: MessageReadStatus[];
}