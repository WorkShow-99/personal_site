// // src/admin/components/chats/AdminChatsWorkspace.tsx
// // Frontend-only placeholder. No chat API or realtime yet.
// // Layout is already the future one: conversation list left, thread right.
// function AdminChatsWorkspace() {
//   return (
//     <section>
//       <header className="adm-page-header">
//         <h1>Chats</h1>
//         <p>Conversations between users and the platform.</p>
//       </header>

//       <div className="adm-chat-layout">
//         <aside className="adm-chat-list">
//           <input type="search" placeholder="Search conversations" disabled />
//           <div className="adm-muted adm-chat-list-empty">No conversations yet.</div>
//         </aside>

//         <div className="adm-chat-thread">
//           <div className="adm-chat-empty">
//             <h2>Admin chat management is coming soon.</h2>
//             <p>
//               You'll be able to browse conversations, read message history and
//               see user details here.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default AdminChatsWorkspace;









import { useEffect, useState, type FormEvent } from "react";
import { Search, MessageCircle, RefreshCw } from "lucide-react";
import {  useCallback, useRef ,useLayoutEffect} from "react";

import { ADMIN_CHAT_WS_URL } from "../../services/websocket";
import {
  setOnlineUsers,
  userCameOnline,
  userWentOffline,
} from "../../features/chat/chatSlice";
import {
  receiveAdminChatMessage,
  markAdminMessagesSeen
} from "../../features/chat/chatSlice";

import MessageComposer from "../../features/chat/components/MessageComposer";

import {
 

  updateAdminChatStatus,
} from "../../features/chat/chatThunks";

import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  loadAdminConversations,
  loadAdminMessages,
  loadAdminMessageReadStatuses,
  markAdminChatMessagesRead,
  sendAdminChatMessage,
} from "../../features/chat/chatThunks";
import {
  selectAdminConversation,
} from "../../features/chat/chatSlice";

import type { ConversationStatus } from "../../features/chat/chatTypes";






function getDateKey(value: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(value);

  const year = parts.find((part) => part.type === "year")!.value;
  const month = parts.find((part) => part.type === "month")!.value;
  const day = parts.find((part) => part.type === "day")!.value;

  return `${year}-${month}-${day}`;
}

function formatMessageDate(value: string) {
  const messageDate = new Date(value);

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const messageKey = getDateKey(messageDate);

  if (messageKey === getDateKey(today)) {
    return "Today";
  }

  if (messageKey === getDateKey(yesterday)) {
    return "Yesterday";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(messageDate);
}



export default function AdminChatsWorkspace() {
  const dispatch = useAppDispatch();
  const [appliedSearch, setAppliedSearch] = useState("");

  const {
    adminConversations,
    adminTotal,
    adminInboxLoading,
    selectedAdminConversationId,
    adminMessages,
adminMessagesLoading,



adminHasMore,
adminLoadingOlderMessages,
onlineUserIds,
sendingAdminMessage,
  } = useAppSelector((state) => state.chat);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
const previousAdminScrollHeightRef = useRef<number | null>(null);
const loadingOlderAdminRef = useRef(false);
const latestAdminMessageIdRef = useRef<number | null>(null);
const isAdminNearBottomRef = useRef(true);
const adminMessageIdsRef = useRef<number[]>([]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ConversationStatus | "all">("open");
  const [unreadOnly, setUnreadOnly] = useState(false);

  
  const selectedConversation = adminConversations.find(
    
    
  (conversation) =>
    conversation.conversation_id === selectedAdminConversationId
);
const selectedConversationIdRef = useRef<number | null>(
  selectedAdminConversationId
);

selectedConversationIdRef.current = selectedAdminConversationId;

const messagesEndRef = useRef<HTMLDivElement>(null);



const handleAdminMessagesScroll = useCallback(() => {
  const container = messagesContainerRef.current;

  if (!container) return;

  const distanceFromBottom =
  container.scrollHeight - container.scrollTop - container.clientHeight;

isAdminNearBottomRef.current = distanceFromBottom < 150;

  // Only load when the admin scrolls near the top.
  if (container.scrollTop > 100) return;

  if (
    !selectedAdminConversationId ||
    !adminHasMore ||
    adminLoadingOlderMessages ||
    loadingOlderAdminRef.current ||
    adminMessages.length === 0
  ) {
    return;
  }

  const firstMessageId = adminMessages[0].id;

  // Remember the current scroll position before prepending.
  previousAdminScrollHeightRef.current = container.scrollHeight;
  loadingOlderAdminRef.current = true;

  dispatch(
    loadAdminMessages({
      conversationId: selectedAdminConversationId,
      params: {
        before_id: firstMessageId,
        limit: 30,
      },
    })
  )
    .unwrap()
    .catch(() => {
      previousAdminScrollHeightRef.current = null;
      loadingOlderAdminRef.current = false;
    });
}, [
  selectedAdminConversationId,
  adminHasMore,
  adminLoadingOlderMessages,
  adminMessages,
  dispatch,
]);


  // async function fetchConversations(searchValue = search) {
  //   await dispatch(
  //     loadAdminConversations({
  //       search: searchValue.trim() || undefined,
  //       status: status === "all" ? undefined : status,
  //       unread_only: unreadOnly,
  //       include_empty: false,
  //       skip: 0,
  //       limit: 20,
  //     })
  //   );
  // }

  async function fetchConversations(searchValue = appliedSearch) {
  await dispatch(
    loadAdminConversations({
      search: searchValue.trim() || undefined,
      status: status === "all" ? undefined : status,
      unread_only: unreadOnly,
      include_empty: false,
      skip: 0,
      limit: 20,
    })
  );
}

  const handleAdminSend = useCallback(
  async (content: string) => {
    if (!selectedAdminConversationId) return;

    await dispatch(
      sendAdminChatMessage({
        conversationId: selectedAdminConversationId,
        payload: { content },
      })
    ).unwrap();
  },
  [dispatch, selectedAdminConversationId]
);


async function handleConversationStatusChange() {
  if (!selectedConversation) return;

  const nextStatus =
    selectedConversation.status === "open" ? "closed" : "open";

  const confirmed = window.confirm(
    nextStatus === "closed"
      ? "Are you sure you want to close this conversation?"
      : "Are you sure you want to reopen this conversation?"
  );

  if (!confirmed) return;

  try {
    await dispatch(
      updateAdminChatStatus({
        conversationId: selectedConversation.conversation_id,
        payload: { status: nextStatus },
      })
    ).unwrap();

    await fetchConversations();
  } catch (error) {
    console.error("Unable to update conversation status:", error);
  }
}

useEffect(() => {
  latestAdminMessageIdRef.current =
    adminMessages.length > 0
      ? adminMessages[adminMessages.length - 1].id
      : null;
}, [adminMessages, selectedAdminConversationId]);



useEffect(() => {
  adminMessageIdsRef.current = adminMessages.map(
    (message) => message.id
  );
}, [adminMessages, selectedAdminConversationId]);

useEffect(() => {
  let socket: WebSocket | null = null;

  let heartbeatInterval: ReturnType<typeof setInterval> | undefined;
  let reconnectTimeout: ReturnType<typeof setTimeout> | undefined;
  let pongTimeout: ReturnType<typeof setTimeout> | undefined;

  let reconnectAttempts = 0;
  let shouldReconnect = true;

  const clearSocketTimers = () => {
    if (heartbeatInterval) {
      clearInterval(heartbeatInterval);
      heartbeatInterval = undefined;
    }

    if (pongTimeout) {
      clearTimeout(pongTimeout);
      pongTimeout = undefined;
    }
  };

  const connect = () => {
    if (!shouldReconnect) return;

    socket = new WebSocket(ADMIN_CHAT_WS_URL);

    socket.onopen = () => {
      console.log("Admin chat WebSocket connected");

      reconnectAttempts = 0;

      heartbeatInterval = setInterval(() => {
        if (socket?.readyState !== WebSocket.OPEN) return;

        socket.send(
          JSON.stringify({
            event: "ping",
            data: {},
          })
        );

        pongTimeout = setTimeout(() => {
          console.warn("Admin WebSocket heartbeat timeout");
          socket?.close();
        }, 10000);
      }, 25000);
    };

    socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);

// Initial presence snapshot
      if (payload.event === "presence:snapshot") {
          if (Array.isArray(payload.data.online_user_ids)) {
            dispatch(setOnlineUsers(payload.data.online_user_ids));
          }

          return;
        }

        // User came online
        if (
          payload.event === "presence:online" &&
          payload.data.entity === "user"
        ) {
          dispatch(userCameOnline(payload.data.user_id));
          return;
        }

        // User went offline
        if (
          payload.event === "presence:offline" &&
          payload.data.entity === "user"
        ) {
          dispatch(userWentOffline(payload.data.user_id));
          return;
        }
        // const payload = JSON.parse(event.data);

        if (payload.event === "connection:ready") {
          console.log("Admin chat WebSocket authenticated");
          return;
        }
        if (
  payload.event === "message:read" &&
  payload.data.reader_type === "user"
) {
  dispatch(
    markAdminMessagesSeen(payload.data.conversation_id)
  );

  return;
}

        if (payload.event === "message:created") {
          dispatch(receiveAdminChatMessage(payload.data));
          if (
          payload.data.sender_type === "user" &&
          payload.data.conversation_id ===
            selectedConversationIdRef.current
        )
        {
            dispatch(
              markAdminChatMessagesRead(payload.data.conversation_id)
            );
          }

          return;
        }

        if (payload.event === "pong") {
          if (pongTimeout) {
            clearTimeout(pongTimeout);
            pongTimeout = undefined;
          }

          return;
        }
      } catch (error) {
        console.error("Invalid admin WebSocket message:", error);
      }
    };

    // socket.onerror = (error) => {
    //   console.error("Admin chat WebSocket error:", error);
    // };
    socket.onerror = () => {
  console.error("Admin chat WebSocket connection error", {
    url: ADMIN_CHAT_WS_URL,
    readyState: socket?.readyState,
  });
};

    socket.onclose = (event) => {
      console.log(
        "Admin chat WebSocket disconnected:",
        event.code,
        event.reason

      );

      clearSocketTimers();

      if (
        !shouldReconnect ||
        event.code === 4401 ||
        event.code === 1008
      ) {
        return;
      }

      const delay = Math.min(
        1000 * 2 ** reconnectAttempts,
        30000
      );

      reconnectAttempts++;

      console.log(
        `Reconnecting admin WebSocket in ${delay / 1000} seconds...`
      );

      reconnectTimeout = setTimeout(connect, delay);
    };
  };

  connect();

  return () => {
    shouldReconnect = false;

    clearSocketTimers();

    if (reconnectTimeout) {
      clearTimeout(reconnectTimeout);
    }

    socket?.close();
  };
}, [dispatch]);

useEffect(() => {
  if (!selectedAdminConversationId) return;

  const conversationId = selectedAdminConversationId;

  const pollMessages = async () => {
    try {
      const lastId = latestAdminMessageIdRef.current;

      const response = await dispatch(
        loadAdminMessages({
          conversationId,
          params: lastId
            ? { after_id: lastId, limit: 30 }
            : { limit: 30 },
        })
      ).unwrap();

      const hasUnreadUserMessages = response.messages.some(
        (message) =>
          message.sender_type === "user" &&
          message.read_at === null
      );

      if (hasUnreadUserMessages) {
        await dispatch(
          markAdminChatMessagesRead(conversationId)
        );
      }
          const messageIds = response.messages.map(
          (message) => message.id
        );

        if (messageIds.length > 0) {
          await dispatch(
            loadAdminMessageReadStatuses({
              conversationId: selectedAdminConversationId!,
              messageIds,
            })
          );
        }
    } catch {
      // Keep polling after temporary network failures.
    }
  };

  const intervalId = window.setInterval(() => {
    void pollMessages();
  }, 5000);

  return () => window.clearInterval(intervalId);
}, [dispatch, selectedAdminConversationId]);


// useEffect(() => {
//   const container = messagesContainerRef.current;

//   if (!container) return;

//   // When switching conversations, show the latest messages.
//   if (selectedAdminConversationId) {
//     isAdminNearBottomRef.current = true;
//     container.scrollTop = container.scrollHeight;
//   }
// }, [selectedAdminConversationId]);


useLayoutEffect(() => {
  const container = messagesContainerRef.current;
  const previousHeight = previousAdminScrollHeightRef.current;

  if (!container || previousHeight === null) return;

  const newHeight = container.scrollHeight;
  const heightDifference = newHeight - previousHeight;

  container.scrollTop += heightDifference;

  previousAdminScrollHeightRef.current = null;
  loadingOlderAdminRef.current = false;
}, [adminMessages]);


// useLayoutEffect(() => {
//   const container = messagesContainerRef.current;

//   if (!container) return;

//   // Don't auto-scroll when older messages are being prepended.
//   if (previousAdminScrollHeightRef.current !== null) return;

//   // Only follow new messages if the admin was already near the bottom.
//   if (isAdminNearBottomRef.current) {
//     container.scrollTop = container.scrollHeight;
//   }
// }, [adminMessages]);


useLayoutEffect(() => {
  const container = messagesContainerRef.current;

  if (!container) return;

  const previousHeight = previousAdminScrollHeightRef.current;

  // Older messages were prepended.
  // Preserve the current viewport instead of jumping to the bottom.
  if (previousHeight !== null) {
    const heightDifference = container.scrollHeight - previousHeight;

    container.scrollTop += heightDifference;

    previousAdminScrollHeightRef.current = null;
    loadingOlderAdminRef.current = false;

    return;
  }

  // A new message arrived. Always show the latest message.
  container.scrollTop = container.scrollHeight;
}, [adminMessages]);
  useEffect(() => {

    
  if (!selectedAdminConversationId) return;

  let active = true;

  async function loadMessages() {
    try {
      const response = await dispatch(
        loadAdminMessages({
          conversationId: selectedAdminConversationId!,
          params: { limit: 30 },
        })
      ).unwrap();

      if (!active) return;

      const hasUnreadUserMessages = response.messages.some(
        (message) =>
          message.sender_type === "user" &&
          message.read_at === null
      );

      if (hasUnreadUserMessages) {
        dispatch(
          markAdminChatMessagesRead(selectedAdminConversationId!)
        );
      }
      const messageIds = adminMessageIdsRef.current;

      if (messageIds.length > 0) {
        await dispatch(
          loadAdminMessageReadStatuses({
            conversationId: selectedAdminConversationId!,
            messageIds,
          })
        );
}
    } catch {
      // Redux handles the request state.
    }
  }

  void loadMessages();

  return () => {
    active = false;
  };
}, [dispatch, selectedAdminConversationId]);


useEffect(() => {
  if (
    selectedAdminConversationId !== null ||
    adminConversations.length === 0
  ) {
    return;
  }

  const preferredConversation = [...adminConversations].sort(
    (a, b) => {
      const unreadDifference = b.unread_count - a.unread_count;

      if (unreadDifference !== 0) return unreadDifference;

      return (
        new Date(b.last_message_at ?? 0).getTime() -
        new Date(a.last_message_at ?? 0).getTime()
      );
    }
  )[0];

  dispatch(
    selectAdminConversation(preferredConversation.conversation_id)
  );
}, [adminConversations, selectedAdminConversationId, dispatch]);

useEffect(() => {
  const refreshInbox = () => {
    void fetchConversations(appliedSearch);
  };

  refreshInbox();

  const intervalId = window.setInterval(refreshInbox, 5000);

  return () => window.clearInterval(intervalId);
}, [dispatch, status, unreadOnly, appliedSearch]);
  // function handleSearch(event: FormEvent<HTMLFormElement>) {
  //   event.preventDefault();
  //   void fetchConversations();
  // }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setAppliedSearch(search.trim());
}

const displayedConversations = [...adminConversations].sort(
  (a, b) => {
    const unreadDifference = b.unread_count - a.unread_count;

    if (unreadDifference !== 0) return unreadDifference;

    return (
      new Date(b.last_message_at ?? 0).getTime() -
      new Date(a.last_message_at ?? 0).getTime()
    );
  }
);
  return (
    // <section className="space-y-6">
    <section className="flex h-[calc(100dvh-140px)] min-h-0 flex-col gap-6 overflow-hidden">
      <header className="adm-page-header">
        <h1>Chats</h1>
        <p>Manage conversations between users and the platform.</p>
      </header>

      {/* <div className="grid min-h-[600px] grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]"> */}
<div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden lg:grid-cols-[360px_1fr]">
        {/* Conversation inbox */}
        {/* <aside className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"> */}
        <aside className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">

          <div className="space-y-4 border-b border-neutral-200 p-4">
            <div className="flex items-center justify-between">
              {/* <div>
                <h2 className="font-semibold text-neutral-900">
                  Conversations
                </h2>
                <p className="text-xs text-neutral-500">
                  {adminTotal} conversations
                </p>
              </div> */}
              <div>
                <h2 className="font-semibold text-neutral-900">
                  Conversations
                </h2>

                <p className="text-xs text-neutral-500">
                  {adminTotal} conversations
                </p>

                <p className="mt-1 text-xs font-medium text-green-600">
                  {onlineUserIds.length} users online
                </p>
              </div>

              <button
                type="button"
                onClick={() => void fetchConversations()}
                disabled={adminInboxLoading}
                className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 disabled:opacity-50"
                aria-label="Refresh conversations"
              >
                <RefreshCw
                  size={17}
                  className={adminInboxLoading ? "animate-spin" : ""}
                />
              </button>
            </div>

            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-neutral-200 px-3">
                <Search size={16} className="text-neutral-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search name or email"
                  className="min-w-0 flex-1 py-2.5 text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-neutral-900 px-4 text-sm text-white hover:bg-neutral-700"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as ConversationStatus | "all")
                }
                className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm"
              >
                <option value="open">Open</option>
                <option value="closed">Closed</option>
                <option value="all">All statuses</option>
              </select>

              <label className="flex items-center gap-2 text-sm text-neutral-600">
                <input
                  type="checkbox"
                  checked={unreadOnly}
                  onChange={(event) => setUnreadOnly(event.target.checked)}
                />
                Unread only
              </label>
            </div>
          </div>

          {/* <div className="max-h-[520px] overflow-y-auto"> */}
          <div className="min-h-0 flex-1 overflow-y-auto">
            {adminInboxLoading && adminConversations.length === 0 ? (
              <div className="p-8 text-center text-sm text-neutral-500">
                Loading conversations...
              </div>
            ) : adminConversations.length === 0 ? (
              <div className="p-8 text-center">
                <MessageCircle
                  size={28}
                  className="mx-auto mb-3 text-neutral-300"
                />
                <p className="text-sm font-medium text-neutral-700">
                  No conversations found
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Try changing your filters.
                </p>
              </div>
            ) : (
              // adminConversations.map((conversation) => {
              displayedConversations.map((conversation) => {
                const selected =
                  selectedAdminConversationId ===
                  conversation.conversation_id;

                return (
                  <button
                    key={conversation.conversation_id}
                    type="button"
                    onClick={() =>
                      dispatch(
                        selectAdminConversation(
                          conversation.conversation_id
                        )
                      )
                    }
                    className={`w-full border-b border-neutral-100 p-4 text-left transition hover:bg-neutral-50 ${
                      selected ? "bg-neutral-100" : "bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        {/* <p className="truncate text-sm font-semibold text-neutral-900">
                          {conversation.user_name}
                        </p> */}
                        <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold text-neutral-900">
              {conversation.user_name}
            </p>

            {/* <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                onlineUserIds.includes(conversation.user_id)
                  ? "bg-green-100 text-green-700"
                  : "bg-neutral-100 text-neutral-500"
              }`}
            >
              {onlineUserIds.includes(conversation.user_id)
                ? "Online"
                : "Offline"}
            </span> */}

            <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium">
  <span
    className={`h-2 w-2 rounded-full ${
      onlineUserIds.includes(conversation.user_id)
        ? "bg-green-500"
        : "bg-neutral-300"
    }`}
  />

  <span
    className={
      onlineUserIds.includes(conversation.user_id)
        ? "text-green-700"
        : "text-neutral-500"
    }
  >
    {onlineUserIds.includes(conversation.user_id)
      ? "Online"
      : "Offline"}
  </span>
</span>
          </div>
                        <p className="truncate text-xs text-neutral-500">
                          {conversation.user_email}
                        </p>
                      </div>

                      {conversation.unread_count > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-neutral-900 px-1.5 text-[10px] font-semibold text-white">
                          {conversation.unread_count}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 truncate text-sm text-neutral-500">
                      {conversation.last_message ?? "No messages yet"}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[11px] capitalize text-neutral-400">
                        {conversation.status}
                      </span>

                      {conversation.last_message_sender && (
                        <span className="text-[11px] text-neutral-400">
                          {conversation.last_message_sender === "admin"
                            ? "You"
                            : "User"}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Message thread - Step 2 */}
        {/* <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="text-center">
            <MessageCircle
              size={36}
              className="mx-auto mb-3 text-neutral-300"
            />
            <h2 className="font-semibold text-neutral-800">
              Select a conversation
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Choose a user from the inbox to view messages.
            </p>
          </div>
        </div> */}
{/* <div className="flex min-h-[600px] flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white"> */}
<div className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">

  {!selectedConversation ? (
    <div className="flex flex-1 items-center justify-center p-6 text-center">
      <div>
        <MessageCircle
          size={36}
          className="mx-auto mb-3 text-neutral-300"
        />
        <h2 className="font-semibold text-neutral-800">
          Select a conversation
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Choose a user from the inbox to view messages.
        </p>
      </div>
    </div>
  ) : (
    <>
      {/* Conversation header */}
      {/* <header className="flex items-center justify-between border-b border-neutral-200 p-4">
        <div className="min-w-0">
          <h2 className="truncate font-semibold text-neutral-900">
            {selectedConversation.user_name}
          </h2>
          <p className="truncate text-xs text-neutral-500">
            {selectedConversation.user_email}
          </p>
        </div>

        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs capitalize text-neutral-600">
          {selectedConversation.status}
        </span>
      </header> */}

      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 p-4">
  <div className="min-w-0">
    <h2 className="truncate font-semibold text-neutral-900">
      {selectedConversation.user_name}
    </h2>
    <p
  className={`mt-1 text-xs font-medium ${
    onlineUserIds.includes(selectedConversation.user_id)
      ? "text-green-600"
      : "text-neutral-400"
  }`}
>
  {onlineUserIds.includes(selectedConversation.user_id)
    ? "● Online"
    : "● Offline"}
</p>

    <p className="truncate text-xs text-neutral-500">
      {selectedConversation.user_email}
    </p>
  </div>

  <div className="flex items-center gap-3">
    <span
      className={`rounded-full px-3 py-1 text-xs capitalize ${
        selectedConversation.status === "open"
          ? "bg-green-100 text-green-700"
          : "bg-neutral-100 text-neutral-600"
      }`}
    >
      {selectedConversation.status}
    </span>

    {/* <button
      type="button"
      onClick={handleConversationStatusChange}
      className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
        selectedConversation.status === "open"
          ? "bg-neutral-900 text-white hover:bg-neutral-700"
          : "bg-green-600 text-white hover:bg-green-700"
      }`}
    >
      {selectedConversation.status === "open"
        ? "Close conversation"
        : "Reopen conversation"}
    </button> */}

    <button
  type="button"
  role="switch"
  aria-checked={selectedConversation.status === "open"}
  aria-label="Toggle conversation status"
  onClick={handleConversationStatusChange}
  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
    selectedConversation.status === "open"
      ? "bg-green-500"
      : "bg-neutral-300"
  }`}
>
  <span
    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
      selectedConversation.status === "open"
        ? "translate-x-6"
        : "translate-x-1"
    }`}
  />
</button>
  </div>
</header>

      {/* Message history */}
      {/* <div className="flex-1 space-y-4 overflow-y-auto bg-neutral-50 p-4"> */}
      {/* <div
  data-lenis-prevent
  className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-neutral-50 p-4"
> */}
<div
  ref={messagesContainerRef}
  onScroll={handleAdminMessagesScroll}
  data-lenis-prevent
  className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-neutral-50 p-4"
>

        {adminMessagesLoading && adminMessages.length === 0 ? (
          <p className="py-8 text-center text-sm text-neutral-500">
            Loading messages...
          </p>
        ) : adminMessages.length === 0 ? (
          <p className="py-8 text-center text-sm text-neutral-500">
            No messages in this conversation yet.
          </p>
        ) : (
          // adminMessages.map((message) => {
          //   const isAdmin = message.sender_type === "admin";

          //   return (
          //     <div
          //       key={message.id}
          //       className={`flex ${
          //         isAdmin ? "justify-end" : "justify-start"
          //       }`}
          //     >
          //       <div
          //         className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[70%] ${
          //           isAdmin
          //             ? "rounded-br-sm bg-neutral-900 text-white"
          //             : "rounded-bl-sm border border-neutral-200 bg-white text-neutral-900"
          //         }`}
          //       >
          //         <p className="whitespace-pre-wrap break-words text-sm leading-6">
          //           {message.content}
          //         </p>

          //         <div className="mt-1.5 flex justify-end gap-2 text-[10px] text-neutral-400">
          //           <span>
          //             {new Intl.DateTimeFormat("en-IN", {
          //               hour: "numeric",
          //               minute: "2-digit",
          //               hour12: true,
          //               timeZone: "Asia/Kolkata",
          //             }).format(new Date(message.created_at))}
          //           </span>

          //           {isAdmin && message.read_at && (
          //             <span>Seen</span>
          //           )}
          //         </div>
          //       </div>
          //     </div>
            
          
          // );


adminMessages.map((message, index) => {
  const isAdmin = message.sender_type === "admin";

  const currentDate = formatMessageDate(message.created_at);

  const previousDate =
    index > 0
      ? formatMessageDate(adminMessages[index - 1].created_at)
      : null;

  const showDateSeparator = currentDate !== previousDate;

  return (
    <div key={message.id}>
      {showDateSeparator && (
        <div className="my-6 flex justify-center">
          <span className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-600 shadow-sm">
            {currentDate}
          </span>
        </div>
      )}

      <div
        className={`flex ${
          isAdmin ? "justify-end" : "justify-start"
        }`}
      >
        <div
          className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[70%] ${
            isAdmin
              ? "rounded-br-sm bg-neutral-900 text-white"
              : "rounded-bl-sm border border-neutral-200 bg-white text-neutral-900"
          }`}
        >
          <p className="whitespace-pre-wrap break-words text-sm leading-6">
            {message.content}
          </p>

          <div className="mt-1.5 flex justify-end gap-2 text-[10px] text-neutral-400">
            <span>
              {new Intl.DateTimeFormat("en-IN", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
                timeZone: "Asia/Kolkata",
              }).format(new Date(message.created_at))}
            </span>

            {isAdmin && message.read_at && (
              <span>Seen</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
})
  

        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message composer */}
      {/* <MessageComposer
        onSend={handleAdminSend}
        sending={sendingAdminMessage}
      /> */}

      {selectedConversation.status === "closed" && (
  <div className="border-t border-neutral-200 bg-neutral-50 px-4 py-3 text-center text-sm text-neutral-500">
    This conversation is closed. Reopen it to send messages.
  </div>
)}

<MessageComposer
  onSend={handleAdminSend}
  sending={sendingAdminMessage}
  disabled={selectedConversation.status === "closed"}
/>
    </>
  )}
</div>
      </div>
    </section>
  );
}
