
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


import {
  loadAdminConversations,
  loadAdminMessages,
  loadAdminMessageReadStatuses,
  sendAdminChatMessage,
  markAdminChatMessagesRead,
  updateAdminChatStatus,
  loadUserMessageReadStatuses,
} from "./chatThunks";

import type { AdminConversation } from "./chatTypes";

import {
  loadUserConversation,
  loadUserMessages,
  sendUserChatMessage,
  markUserChatMessagesRead,

} from "./chatThunks";


import type {
  Conversation,
  ChatMessage,
} from "./chatTypes";

interface ChatState {
  conversation: Conversation | null;
  messages: ChatMessage[];
  processedAdminMessageIds: number[];

  conversationLoading: boolean;
  messagesLoading: boolean;
  sendingMessage: boolean;
  onlineUserIds: number[];
  reopeningConversation: boolean;


    hasMore: boolean;
    loadingOlderMessages: boolean;
    error: string | null;

  // Admin inbox
adminConversations: AdminConversation[];
adminTotal: number;
adminSkip: number;
adminLimit: number;

adminInboxLoading: boolean;
adminMessagesLoading: boolean;
sendingAdminMessage: boolean;

adminLoadingOlderMessages: boolean;

selectedAdminConversationId: number | null;
adminMessages: ChatMessage[];
adminHasMore: boolean;
}

const initialState: ChatState = {
  conversation: null,
  messages: [],
  processedAdminMessageIds: [],

  conversationLoading: false,
  messagesLoading: false,
  sendingMessage: false,
  reopeningConversation: false,

    
  hasMore: false,
loadingOlderMessages: false,
onlineUserIds: [],
error: null,
  adminConversations: [],
    adminTotal: 0,
    adminSkip: 0,
    adminLimit: 20,

    adminInboxLoading: false,
    adminMessagesLoading: false,
    sendingAdminMessage: false,
    adminLoadingOlderMessages: false,


    selectedAdminConversationId: null,
    adminMessages: [],
    adminHasMore: false,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,

  reducers: {
    clearChatError(state) {
      state.error = null;
    },
    selectAdminConversation(state, action: PayloadAction<number | null>) {
    state.selectedAdminConversationId = action.payload;
    state.adminMessages = [];
    state.adminHasMore = false;
    },



   receiveUserChatMessage(
  state,
  action: PayloadAction<ChatMessage>
) {
  const message = action.payload;

  // Only accept messages for the user's current conversation.
  if (
    !state.conversation ||
    state.conversation.id !== message.conversation_id
  ) {
    return;
  }

  // Prevent duplicates from REST and WebSocket.
  const alreadyExists = state.messages.some(
    (item) => item.id === message.id
  );

  if (!alreadyExists) {
    state.messages.push(message);

    // Keep messages in chronological order.
    state.messages.sort((a, b) => a.id - b.id);
  }

  // Update timestamp only when this is the latest message.
  const latestMessage = state.messages.reduce(
    (latest, item) => item.id > latest.id ? item : latest,
    message
  );

  state.conversation.last_message_at = latestMessage.created_at;
},

    markUserMessagesSeen(
    state,
    action: PayloadAction<number>
    ) {
    const conversationId = action.payload;

    if (state.conversation?.id !== conversationId) {
        return;
    }

    state.messages = state.messages.map((message) => {
        if (
        message.sender_type === "user" &&
        message.read_at === null
        ) {
        return {
            ...message,
            read_at: new Date().toISOString(),
        };
        }

        return message;
    });
    },

    // receiveAdminChatMessage(
    // state,
    // action: PayloadAction<ChatMessage>
    // ) {
    // const message = action.payload;
    // const conversationId = message.conversation_id;

    // // Update the matching inbox conversation.
    // const conversation = state.adminConversations.find(
    //     (item) => item.conversation_id === conversationId
    // );

    // if (conversation) {
    //     conversation.last_message = message.content;
    //     conversation.last_message_sender = message.sender_type;
    //     conversation.last_message_at = message.created_at;

    //     // Count unread messages only for conversations
    //     // that are not currently selected.
    //     if (
    //     message.sender_type === "user" &&
    //     state.selectedAdminConversationId !== conversationId
    //     ) {
    //     conversation.unread_count += 1;
    //     }
    // }

    // // Only add the message to the currently selected thread.
    // if (state.selectedAdminConversationId !== conversationId) {
    //     return;
    // }

    // // Prevent duplicates from REST polling and WebSocket.
    // const alreadyExists = state.adminMessages.some(
    //     (item) => item.id === message.id
    // );

    // if (!alreadyExists) {
    //     state.adminMessages.push(message);
    // }
    // },
        // Initial presence state received when admin connects.
        
        

//         receiveAdminChatMessage(
//   state,
//   action: PayloadAction<ChatMessage>
// ) {
//   const message = action.payload;
//   const conversationId = message.conversation_id;

//   const alreadyExists = state.adminMessages.some(
//     (item) => item.id === message.id
//   );

//   // Update the matching inbox conversation.
//   const conversation = state.adminConversations.find(
//     (item) => item.conversation_id === conversationId
//   );

//   if (conversation && !alreadyExists) {
//     conversation.last_message = message.content;
//     conversation.last_message_sender = message.sender_type;
//     conversation.last_message_at = message.created_at;

//     if (
//       message.sender_type === "user" &&
//       state.selectedAdminConversationId !== conversationId
//     ) {
//       conversation.unread_count += 1;
//     }
//   }

//   // Only add the message to the currently selected thread.
//   if (state.selectedAdminConversationId !== conversationId) {
//     return;
//   }

//   if (!alreadyExists) {
//     state.adminMessages.push(message);
//   }
// },


receiveAdminChatMessage(
  state,
  action: PayloadAction<ChatMessage>
) {
  const message = action.payload;
  const conversationId = message.conversation_id;

  // Ignore duplicate WebSocket events.
  if (state.processedAdminMessageIds.includes(message.id)) {
    return;
  }

  // Remember this event ID.
  state.processedAdminMessageIds.push(message.id);

  // Keep the cache bounded to the latest 500 events.
  if (state.processedAdminMessageIds.length > 500) {
    state.processedAdminMessageIds.shift();
  }

  // Update the matching inbox conversation.
//   const conversation = state.adminConversations.find(
//     (item) => item.conversation_id === conversationId
//   );

//   if (conversation) {
//     conversation.last_message = message.content;
//     conversation.last_message_sender = message.sender_type;
//     conversation.last_message_at = message.created_at;

//     if (
//       message.sender_type === "user" &&
//       state.selectedAdminConversationId !== conversationId
//     ) {
//       conversation.unread_count += 1;
//     }
//   }
// Update the matching inbox conversation.
const conversation = state.adminConversations.find(
  (item) => item.conversation_id === conversationId
);

if (
  conversation &&
  (
    conversation.last_message_id === null ||
    message.id > conversation.last_message_id
  )
) {
conversation.last_message_id = message.id;
  conversation.last_message = message.content;
  conversation.last_message_sender = message.sender_type;
  conversation.last_message_at = message.created_at;

  if (
    message.sender_type === "user" &&
    state.selectedAdminConversationId !== conversationId
  ) {
    conversation.unread_count += 1;
  }
}

  // Only add the message to the currently selected thread.
  if (state.selectedAdminConversationId !== conversationId) {
    return;
  }

  const alreadyExists = state.adminMessages.some(
    (item) => item.id === message.id
  );

  if (!alreadyExists) {
    state.adminMessages.push(message);
    state.adminMessages.sort((a, b) => a.id - b.id);
  }
},

        setOnlineUsers(
        state,
        action: PayloadAction<number[]>
        ) {
        state.onlineUserIds = [...new Set(action.payload)];
        },

        // A user connected.
        userCameOnline(
        state,
        action: PayloadAction<number>
        ) {
        if (!state.onlineUserIds.includes(action.payload)) {
            state.onlineUserIds.push(action.payload);
        }
        },

        // A user disconnected.
        userWentOffline(
        state,
        action: PayloadAction<number>
        ) {
        state.onlineUserIds = state.onlineUserIds.filter(
            (userId) => userId !== action.payload
        );
        },

    clearUserChat(state) {
      state.conversation = null;
      state.messages = [];
      state.hasMore = false;
      state.error = null;
    },

    markAdminMessagesSeen(
  state,
  action: PayloadAction<number>
) {
  const conversationId = action.payload;

  if (state.selectedAdminConversationId !== conversationId) {
    return;
  }

  state.adminMessages = state.adminMessages.map((message) => {
    if (
      message.sender_type === "admin" &&
      message.read_at === null
    ) {
      return {
        ...message,
        read_at: new Date().toISOString(),
      };
    }

    return message;
  });
},
  },

  extraReducers: (builder) => {
    // Load conversation
    builder
      .addCase(loadUserConversation.pending, (state) => {
        // Show loading only when the conversation has not loaded yet.
        if (!state.conversation) {
            state.conversationLoading = true;
        }

        // Don't clear errors on every background refresh.
        })

        .addCase(loadUserMessageReadStatuses.fulfilled, (state, action) => {
  const readStatuses = new Map(
    action.payload.messages.map((message) => [
      message.id,
      message.read_at,
    ])
  );

  state.messages = state.messages.map((message) => {
    if (!readStatuses.has(message.id)) {
      return message;
    }

    return {
      ...message,
      read_at: readStatuses.get(message.id) ?? null,
    };
  });
})
      .addCase(loadUserConversation.fulfilled, (state, action) => {
        state.conversationLoading = false;
        state.conversation = action.payload;
      })
      .addCase(loadUserConversation.rejected, (state, action) => {
        state.conversationLoading = false;
        state.error = action.payload ?? "Could not load conversation.";
      });


        // Reopen user conversation
    // builder
    // .addCase(reopenUserChatConversation.pending, (state) => {
    //     state.reopeningConversation = true;
    //     state.error = null;
    // })
    // .addCase(reopenUserChatConversation.fulfilled, (state, action) => {
    //     state.reopeningConversation = false;
    //     state.conversation = action.payload;
    // })
    // .addCase(reopenUserChatConversation.rejected, (state, action) => {
    //     state.reopeningConversation = false;
    //     state.error =
    //     action.payload ?? "Could not reopen conversation.";
    // });

    // Load messages
    builder
    //   .addCase(loadUserMessages.pending, (state) => {
    //     state.messagesLoading = true;
    //     state.error = null;
    //   })
//     .addCase(loadUserMessages.pending, (state, action) => {
//             if (action.meta.arg?.before_id) {
//                 state.loadingOlderMessages = true;
//             } else if (!action.meta.arg?.after_id) {
//                 state.messagesLoading = true;
//             }
// })
//       .addCase(loadUserMessages.fulfilled, (state, action) => {
//         // state.messagesLoading = false;

//         if (action.meta.arg?.before_id) {
//   state.loadingOlderMessages = false;
// } else if (!action.meta.arg?.after_id) {
//   state.messagesLoading = false;
// }

//         state.hasMore = action.payload.has_more;

//         const incoming = action.payload.messages;

//         // Initial/latest page
//         if (!action.meta.arg?.before_id && !action.meta.arg?.after_id) {
//           state.messages = incoming;
//           return;
//         }

//         // Older messages
//         if (action.meta.arg?.before_id) {
//           const existingIds = new Set(state.messages.map((m) => m.id));

//           state.messages = [
//             ...incoming.filter((m) => !existingIds.has(m.id)),
//             ...state.messages,
//           ];

//           return;
//         }

//       const existingIds = new Set(state.messages.map((m) => m.id));

//         const newMessages = incoming.filter(
//         (message) => !existingIds.has(message.id)
//         );

//         // Only update Redux messages when genuinely new messages arrive.
//         if (newMessages.length > 0) {
//         state.messages.push(...newMessages);
//         }
//       })
//     //   .addCase(loadUserMessages.rejected, (state, action) => {
//     //     state.messagesLoading = false;
//     //     state.error = action.payload ?? "Could not load messages.";
//     //   });

//         .addCase(loadUserMessages.rejected, (state, action) => {
//         if (action.meta.arg?.before_id) {
//             state.loadingOlderMessages = false;
//         } else if (!action.meta.arg?.after_id) {
//             state.messagesLoading = false;
//         }

//         state.error = action.payload ?? "Could not load messages.";
//         });


.addCase(loadUserMessages.pending, (state, action) => {
  if (action.meta.arg?.before_id) {
    state.loadingOlderMessages = true;
  } else if (!action.meta.arg?.after_id) {
    state.messagesLoading = true;
  }

  state.error = null;
})

.addCase(loadUserMessages.fulfilled, (state, action) => {
  if (action.meta.arg?.before_id) {
    state.loadingOlderMessages = false;
  } else if (!action.meta.arg?.after_id) {
    state.messagesLoading = false;
  }

  // Only initial and older-message requests update older history.
  if (!action.meta.arg?.after_id) {
    state.hasMore = action.payload.has_more;
  }

  const incoming = action.payload.messages;

  // Initial/latest page
//   if (!action.meta.arg?.before_id && !action.meta.arg?.after_id) {
//     state.messages = incoming;
//     return;
//   }
if (!action.meta.arg?.before_id && !action.meta.arg?.after_id) {
  const existingById = new Map(
    state.messages.map((message) => [
      message.id,
      message,
    ])
  );

  for (const message of incoming) {
    existingById.set(message.id, message);
  }

  state.messages = Array.from(
    existingById.values()
  ).sort((a, b) => a.id - b.id);

  return;
}

  const existingIds = new Set(state.messages.map((m) => m.id));

  // Older messages: prepend
  if (action.meta.arg?.before_id) {
    state.messages = [
      ...incoming.filter((m) => !existingIds.has(m.id)),
      ...state.messages,
    ];
    return;
  }

  // Newer messages: append
  const newMessages = incoming.filter(
    (message) => !existingIds.has(message.id)
  );

  if (newMessages.length > 0) {
    state.messages.push(...newMessages);
  }
})

.addCase(loadUserMessages.rejected, (state, action) => {
  if (action.meta.arg?.before_id) {
    state.loadingOlderMessages = false;
  } else if (!action.meta.arg?.after_id) {
    state.messagesLoading = false;
  }

  state.error = action.payload ?? "Could not load messages.";
});
    // Send message
    builder
      .addCase(sendUserChatMessage.pending, (state) => {
        state.sendingMessage = true;
        state.error = null;
      })
      .addCase(sendUserChatMessage.fulfilled, (state, action) => {
        state.sendingMessage = false;

        if (!state.messages.some((m) => m.id === action.payload.id)) {
          state.messages.push(action.payload);
        }

        if (state.conversation) {
          state.conversation.last_message_at =
            action.payload.created_at;

         
        }
      })
      .addCase(sendUserChatMessage.rejected, (state, action) => {
        state.sendingMessage = false;
        state.error = action.payload ?? "Could not send message.";
      });

    // Mark messages read
    builder.addCase(
      markUserChatMessagesRead.fulfilled,
      (state, action) => {
        if (action.payload.updated > 0) {
          state.messages = state.messages.map((message) => {
            if (
              message.sender_type === "admin" &&
              message.read_at === null
            ) {
              return {
                ...message,
                read_at: new Date().toISOString(),
              };
            }

            return message;
          });
        }
      }
    );


// ========================================
// ADMIN INBOX
// ========================================

builder
  .addCase(loadAdminConversations.pending, (state) => {
    state.adminInboxLoading = true;
  })
//   .addCase(loadAdminConversations.fulfilled, (state, action) => {
//     state.adminInboxLoading = false;
//     state.adminConversations = action.payload.conversations;
//     state.adminTotal = action.payload.total;
//     state.adminSkip = action.payload.skip;
//     state.adminLimit = action.payload.limit;
//   })
.addCase(loadAdminConversations.fulfilled, (state, action) => {
  state.adminInboxLoading = false;

  const incoming = action.payload.conversations;

  // First page: refresh the inbox while preserving newer WebSocket updates.
  if (action.payload.skip === 0) {
    const existingById = new Map(
      state.adminConversations.map((conversation) => [
        conversation.conversation_id,
        conversation,
      ])
    );

    state.adminConversations = incoming.map((serverConversation) => {
      const existing = existingById.get(
        serverConversation.conversation_id
      );

      if (
        !existing ||
        (existing.last_message_id ?? 0) <=
          (serverConversation.last_message_id ?? 0)
      ) {
        return serverConversation;
      }

      // Preserve the newer WebSocket preview.
      return {
        ...serverConversation,
        last_message_id: existing.last_message_id,
        last_message: existing.last_message,
        last_message_sender: existing.last_message_sender,
        last_message_at: existing.last_message_at,
        unread_count: Math.max(
          serverConversation.unread_count,
          existing.unread_count
        ),
      };
    });
  } else {
    // Later pages: append without duplicating conversations.
    const existingIds = new Set(
      state.adminConversations.map(
        (conversation) => conversation.conversation_id
      )
    );

    state.adminConversations.push(
      ...incoming.filter(
        (conversation) => !existingIds.has(conversation.conversation_id)
      )
    );
  }

  state.adminTotal = action.payload.total;
  state.adminSkip = action.payload.skip;
  state.adminLimit = action.payload.limit;
})
  .addCase(loadAdminConversations.rejected, (state, action) => {
    state.adminInboxLoading = false;
    state.error = action.payload ?? "Could not load admin inbox.";
  });

// ========================================
// ADMIN MESSAGE HISTORY
// ========================================

// builder
//   .addCase(loadAdminMessages.pending, (state) => {
//     state.adminMessagesLoading = true;
//   })
//   .addCase(loadAdminMessages.fulfilled, (state, action) => {
//     state.adminMessagesLoading = false;

//     // Ignore responses belonging to a conversation
//     // that is no longer selected.
//     if (
//       state.selectedAdminConversationId !==
//       action.meta.arg.conversationId
//     ) {
//       return;
//     }

//     const incoming = action.payload.messages;
//     const params = action.meta.arg.params;

//     state.adminHasMore = action.payload.has_more;

//     if (!params?.before_id && !params?.after_id) {
//       state.adminMessages = incoming;
//       return;
//     }

//     const existingIds = new Set(
//       state.adminMessages.map((message) => message.id)
//     );

//     const uniqueIncoming = incoming.filter(
//       (message) => !existingIds.has(message.id)
//     );

//     if (params?.before_id) {
//       state.adminMessages = [
//         ...uniqueIncoming,
//         ...state.adminMessages,
//       ];
//     } else {
//       state.adminMessages = [
//         ...state.adminMessages,
//         ...uniqueIncoming,
//       ];
//     }
//   })
//   .addCase(loadAdminMessages.rejected, (state, action) => {
//     state.adminMessagesLoading = false;
//     state.error = action.payload ?? "Could not load admin messages.";
//   });
// ========================================
// ADMIN MESSAGE HISTORY
// ========================================

builder
  .addCase(loadAdminMessages.pending, (state, action) => {
    if (action.meta.arg.params?.before_id) {
      state.adminLoadingOlderMessages = true;
    } else if (!action.meta.arg.params?.after_id) {
      state.adminMessagesLoading = true;
    }
  })
  .addCase(loadAdminMessages.fulfilled, (state, action) => {
    const params = action.meta.arg.params;

    if (params?.before_id) {
      state.adminLoadingOlderMessages = false;
    } else if (!params?.after_id) {
      state.adminMessagesLoading = false;
    }

    // Ignore responses belonging to a conversation
    // that is no longer selected.
    if (
      state.selectedAdminConversationId !==
      action.meta.arg.conversationId
    ) {
      return;
    }

    const incoming = action.payload.messages;

    // Update pagination only for initial and older history requests.
    if (!params?.after_id) {
      state.adminHasMore = action.payload.has_more;
    }

    // // Initial/latest page.
    // if (!params?.before_id && !params?.after_id) {
    //   state.adminMessages = incoming;
    //   return;
    // }

    // Initial/latest page.
// Merge instead of replacing to preserve messages
// that may have arrived through WebSocket meanwhile.
if (!params?.before_id && !params?.after_id) {
  const existingById = new Map(
    state.adminMessages.map((message) => [
      message.id,
      message,
    ])
  );

  for (const message of incoming) {
    existingById.set(message.id, message);
  }

  state.adminMessages = Array.from(
    existingById.values()
  ).sort((a, b) => a.id - b.id);

  return;
}
    const existingIds = new Set(
      state.adminMessages.map((message) => message.id)
    );

    const uniqueIncoming = incoming.filter(
      (message) => !existingIds.has(message.id)
    );

    // Older messages: prepend.
    if (params?.before_id) {
      state.adminMessages = [
        ...uniqueIncoming,
        ...state.adminMessages,
      ];
    } else {
      // Newer messages: append.
      state.adminMessages.push(...uniqueIncoming);
    }
  })
  .addCase(loadAdminMessages.rejected, (state, action) => {
  if (action.meta.arg.params?.before_id) {
    state.adminLoadingOlderMessages = false;
  } else if (!action.meta.arg.params?.after_id) {
    state.adminMessagesLoading = false;
  }

  state.error = action.payload ?? "Could not load admin messages.";
})
.addCase(
  loadAdminMessageReadStatuses.fulfilled,
  (state, action) => {
    const conversationId = action.meta.arg.conversationId;

    if (state.selectedAdminConversationId !== conversationId) {
      return;
    }

    const readStatuses = new Map(
      action.payload.messages.map((message) => [
        message.id,
        message.read_at,
      ])
    );

    state.adminMessages = state.adminMessages.map((message) => {
      if (!readStatuses.has(message.id)) {
        return message;
      }

      return {
        ...message,
        read_at: readStatuses.get(message.id) ?? null,
      };
    });
  }
)
  
  
  

// ========================================
// ADMIN SEND MESSAGE
// ========================================

builder
  .addCase(sendAdminChatMessage.pending, (state) => {
    state.sendingAdminMessage = true;
  })
  .addCase(sendAdminChatMessage.fulfilled, (state, action) => {
    state.sendingAdminMessage = false;

    const message = action.payload;

    if (
      state.selectedAdminConversationId === message.conversation_id &&
      !state.adminMessages.some((item) => item.id === message.id)
    ) {
      state.adminMessages.push(message);
    }

    const conversation = state.adminConversations.find(
      (item) => item.conversation_id === message.conversation_id
    );

    if (
  conversation &&
  message.id > (conversation.last_message_id ?? 0)
) {
      conversation.last_message = message.content;
      conversation.last_message_sender = "admin";
      conversation.last_message_at = message.created_at;
    }
  })
  .addCase(sendAdminChatMessage.rejected, (state, action) => {
    state.sendingAdminMessage = false;
    state.error = action.payload ?? "Could not send admin message.";
  });

// ========================================
// ADMIN READ RECEIPTS
// ========================================

// builder.addCase(
//   markAdminChatMessagesRead.fulfilled,
//   (state, action) => {
//     if (action.payload.updated > 0) {
//     //   state.adminMessages = state.adminMessages.map((message) => {
//     //     if (
//     //       message.sender_type === "user" &&
//     //       message.read_at === null
//     //     ) {
//     //       return {
//     //         ...message,
//     //         read_at: new Date().toISOString(),
//     //       };
//     //     }

//     //     return message;
//     //   });
//         state.adminMessages = state.adminMessages.map((message) => {
//     if (
//         message.sender_type === "user" &&
//         message.read_at === null
//     ) {
//         return {
//         ...message,
//         read_at: new Date().toISOString(),
//         };
//     }

//     return message;
//     });
//     }

//     const conversation = state.adminConversations.find(
//       (item) =>
//         item.conversation_id === action.meta.arg
//     );

//     if (conversation) {
//       conversation.unread_count = 0;
//     }
//   }
// );


builder.addCase(
  markAdminChatMessagesRead.fulfilled,
  (state, action) => {
    const conversationId = action.meta.arg;

    // Update messages only if this conversation is still selected.
    if (
      state.selectedAdminConversationId === conversationId &&
      action.payload.updated > 0
    ) {
      state.adminMessages = state.adminMessages.map((message) => {
        if (
          message.sender_type === "user" &&
          message.read_at === null
        ) {
          return {
            ...message,
            read_at: new Date().toISOString(),
          };
        }

        return message;
      });
    }

    // Update unread count for the correct inbox conversation.
    const conversation = state.adminConversations.find(
      (item) => item.conversation_id === conversationId
    );

    if (conversation) {
      conversation.unread_count = 0;
    }
  }
);


// ========================================
// ADMIN CONVERSATION STATUS
// ========================================

builder
  .addCase(updateAdminChatStatus.fulfilled, (state, action) => {
    const conversation = state.adminConversations.find(
      (item) => item.conversation_id === action.payload.id
    );

    if (conversation) {
      conversation.status = action.payload.status;
    }
  })
  .addCase(updateAdminChatStatus.rejected, (state, action) => {
    state.error = action.payload ?? "Could not update conversation status.";
  });

  },
});

// export const { clearChatError, clearUserChat } = chatSlice.actions;
export const {
  clearChatError,
  clearUserChat,
  receiveUserChatMessage,
  receiveAdminChatMessage,
  markUserMessagesSeen,
  setOnlineUsers,
  userCameOnline,
  userWentOffline,
  markAdminMessagesSeen
} = chatSlice.actions;
export const {
  selectAdminConversation,
} = chatSlice.actions;

export default chatSlice.reducer;
