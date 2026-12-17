
import { createAsyncThunk } from "@reduxjs/toolkit";

import type { MessageReadStatusResponse } from "./chatTypes";
import { fetchAdminMessageReadStatuses, fetchUserMessageReadStatuses } from "../../services/chatApi";
import {
  fetchAdminConversations,
  fetchAdminMessages,
  sendAdminMessage,
  markAdminMessagesRead,
  updateAdminConversationStatus,
} from "../../services/chatApi";

import type {

  AdminConversationFilters,
  AdminConversationListResponse,
  Conversation,
  MessagePaginationParams,
  UpdateConversationStatusPayload,
} from "./chatTypes";




import {
  fetchUserConversation,
  fetchUserMessages,
  sendUserMessage,
  markUserMessagesRead,
//   reopenUserConversation,
} from "../../services/chatApi";


import type {

  ChatMessage,
  MessageListResponse,

  SendMessagePayload,
  MarkReadResponse,
} from "./chatTypes";

export const loadUserConversation = createAsyncThunk<
  Conversation,
  void,
  { rejectValue: string }
>("chat/loadUserConversation", async (_, { rejectWithValue }) => {
  try {
    return await fetchUserConversation();
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Could not load conversation."
    );
  }
});

// export const reopenUserChatConversation = createAsyncThunk<
//   Conversation,
//   void,
//   { rejectValue: string }
// >(
//   "chat/reopenUserChatConversation",
//   async (_, { rejectWithValue }) => {
//     try {
//       return await reopenUserConversation();
//     } catch (error: any) {
//       return rejectWithValue(
//         error.response?.data?.detail ??
//           "Could not reopen conversation."
//       );
//     }
//   }
// );



export const loadUserMessages = createAsyncThunk<
  MessageListResponse,
  MessagePaginationParams | undefined,
  { rejectValue: string }
>("chat/loadUserMessages", async (params, { rejectWithValue }) => {
  try {
    return await fetchUserMessages(params);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Could not load messages."
    );
  }
});


export const loadUserMessageReadStatuses = createAsyncThunk<
  MessageReadStatusResponse,
  number[],
  { rejectValue: string }
>(
  "chat/loadUserMessageReadStatuses",
  async (messageIds, { rejectWithValue }) => {
    try {
      return await fetchUserMessageReadStatuses(messageIds);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail ??
          "Could not synchronize message read statuses."
      );
    }
  }
);


export const sendUserChatMessage = createAsyncThunk<
  ChatMessage,
  SendMessagePayload,
  { rejectValue: string }
>("chat/sendUserChatMessage", async (payload, { rejectWithValue }) => {
  try {
    return await sendUserMessage(payload);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Could not send message."
    );
  }
});

export const markUserChatMessagesRead = createAsyncThunk<
  MarkReadResponse,
  void,
  { rejectValue: string }
>("chat/markUserChatMessagesRead", async (_, { rejectWithValue }) => {
  try {
    return await markUserMessagesRead();
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail ?? "Could not mark messages as read."
    );
  }
});

export const loadAdminConversations = createAsyncThunk<
  AdminConversationListResponse,
  AdminConversationFilters,
  { rejectValue: string }
>(
  "chat/loadAdminConversations",
  async (filters, { rejectWithValue }) => {
    try {
      return await fetchAdminConversations(filters);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail ?? "Could not load conversations."
      );
    }
  }
);

interface AdminMessagesArgs {
  conversationId: number;
  params?: MessagePaginationParams;
}

export const loadAdminMessages = createAsyncThunk<
  MessageListResponse,
  AdminMessagesArgs,
  { rejectValue: string }
>(
  "chat/loadAdminMessages",
  async ({ conversationId, params }, { rejectWithValue }) => {
    try {
      return await fetchAdminMessages(conversationId, params);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail ?? "Could not load messages."
      );
    }
  }
);


interface AdminMessageReadStatusesArgs {
  conversationId: number;
  messageIds: number[];
}

export const loadAdminMessageReadStatuses = createAsyncThunk<
  MessageReadStatusResponse,
  AdminMessageReadStatusesArgs,
  { rejectValue: string }
>(
  "chat/loadAdminMessageReadStatuses",
  async ({ conversationId, messageIds }, { rejectWithValue }) => {
    try {
      return await fetchAdminMessageReadStatuses(
        conversationId,
        messageIds
      );
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail ??
          "Could not synchronize message read statuses."
      );
    }
  }
);

interface SendAdminMessageArgs {
  conversationId: number;
  payload: SendMessagePayload;
}

export const sendAdminChatMessage = createAsyncThunk<
  ChatMessage,
  SendAdminMessageArgs,
  { rejectValue: string }
>(
  "chat/sendAdminChatMessage",
  async ({ conversationId, payload }, { rejectWithValue }) => {
    try {
      return await sendAdminMessage(conversationId, payload);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail ?? "Could not send message."
      );
    }
  }
);

export const markAdminChatMessagesRead = createAsyncThunk<
  MarkReadResponse,
  number,
  { rejectValue: string }
>(
  "chat/markAdminChatMessagesRead",
  async (conversationId, { rejectWithValue }) => {
    try {
      return await markAdminMessagesRead(conversationId);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail ?? "Could not mark messages as read."
      );
    }
  }
);

interface UpdateAdminStatusArgs {
  conversationId: number;
  payload: UpdateConversationStatusPayload;
}

export const updateAdminChatStatus = createAsyncThunk<
  Conversation,
  UpdateAdminStatusArgs,
  { rejectValue: string }
>(
  "chat/updateAdminChatStatus",
  async ({ conversationId, payload }, { rejectWithValue }) => {
    try {
      return await updateAdminConversationStatus(conversationId, payload);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail ?? "Could not update conversation status."
      );
    }
  }
);
