


// import {
//   USER_CHAT_WS_URL,
//   setUserChatSocket,
// } from "../../../services/websocket";



// import {
//   receiveUserChatMessage,
//   markUserMessagesSeen,
// } from "../../chat/chatSlice";

// import {
//   useCallback,
//   useEffect,
//   useLayoutEffect,
//   useRef,
//   useState,
// } from "react";
// import MessageBubble from "../../chat/components/MessageBubble";
// import MessageComposer from "../../chat/components/MessageComposer";



// import {
//   loadUserConversation,
//   loadUserMessages,
//   sendUserChatMessage,
//   markUserChatMessagesRead,
//   loadUserMessageReadStatuses

// } from "../../chat/chatThunks";
// import {
//   clearChatError,
//   clearUserChat,
// } from "../../chat/chatSlice";

// import {
//   useAppDispatch,
//   useAppSelector,
// } from "../../../store/store";



// function getDateKey(value: Date) {
//   const parts = new Intl.DateTimeFormat("en-CA", {
//     timeZone: "Asia/Kolkata",
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit",
//   }).formatToParts(value);

//   const year = parts.find((part) => part.type === "year")!.value;
//   const month = parts.find((part) => part.type === "month")!.value;
//   const day = parts.find((part) => part.type === "day")!.value;

//   return `${year}-${month}-${day}`;
// }

// function formatMessageDate(value: string) {
//   const messageDate = new Date(value);
//   const today = new Date();

//   const yesterday = new Date();
//   yesterday.setDate(yesterday.getDate() - 1);

//   const messageKey = getDateKey(messageDate);

//   if (messageKey === getDateKey(today)) {
//     return "Today";
//   }

//   if (messageKey === getDateKey(yesterday)) {
//     return "Yesterday";
//   }

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     timeZone: "Asia/Kolkata",
//   }).format(messageDate);
// }



// export default function UserChat() {
//   const dispatch = useAppDispatch();
//   const [adminOnline, setAdminOnline] = useState<boolean | null>(null);

//   useEffect(() => {
//   console.log("🟢 UserChat MOUNTED");

//   return () => {
//     console.log("🔴 UserChat UNMOUNTED");
//   };
// }, []);


//  const {
//   conversation,
//   messages,
//   conversationLoading,
//   messagesLoading,
//   loadingOlderMessages,
//   hasMore,
//   sendingMessage,
//   error,
// } = useAppSelector((state) => state.chat);



// useEffect(() => {
//   console.log("Messages updated:", messages.length);
// }, [messages]);


// const messagesContainerRef = useRef<HTMLDivElement>(null);
// const messagesEndRef = useRef<HTMLDivElement>(null);
// const previousMessageCountRef = useRef(0);
// const lastMessageIdRef = useRef<number | null>(null);
// const messageIdsRef = useRef<number[]>([]);
// // Older-message pagination
// const loadingOlderRef = useRef(false);
// const previousScrollHeightRef = useRef<number | null>(null);

// const previousFirstMessageIdRef = useRef<number | null>(null);



// useEffect(() => {
//   const container = messagesContainerRef.current;
//   if (!container) return;

//   const handleWheel = (event: WheelEvent) => {
//     console.log("WHEEL EVENT", {
//       target: (event.target as HTMLElement).tagName,
//       currentTarget: event.currentTarget,
//       defaultPrevented: event.defaultPrevented,
//       deltaY: event.deltaY,
//       scrollTop: container.scrollTop,
//     });
//   };

//   container.addEventListener("wheel", handleWheel, {
//     passive: true,
//   });

//   return () => {
//     container.removeEventListener("wheel", handleWheel);
//   };
// }, []);
// useEffect(() => {
//   const container = messagesContainerRef.current;

//   if (!container) return;

//   const elements = [];
//   let element: HTMLElement | null = container;

//   while (element && elements.length < 7) {
//     const styles = window.getComputedStyle(element);

//     elements.push({
//       element: element.tagName,
//       className: element.className,
//       clientHeight: element.clientHeight,
//       scrollHeight: element.scrollHeight,
//       overflowY: styles.overflowY,
//       minHeight: styles.minHeight,
//       height: styles.height,
//       display: styles.display,
//     });

//     element = element.parentElement;
//   }

//   console.log("CHAT SCROLL DIMENSIONS");
//   console.table(elements);
// }, [messages]);


// const handleMessagesScroll = useCallback(async () => {
//   const container = messagesContainerRef.current;

//   if (
//     !container ||
//     !hasMore ||
//     messages.length === 0 ||
//     loadingOlderRef.current ||
//     loadingOlderMessages
//   ) {
//     return;
//   }

//   if (container.scrollTop > 100) {
//     return;
//   }

//   const firstMessageId = messages[0].id;

//   loadingOlderRef.current = true;
//   previousScrollHeightRef.current = container.scrollHeight;

//   try {
//     await dispatch(
//       loadUserMessages({
//         before_id: firstMessageId,
//         limit: 30,
//       })
//     ).unwrap();

//     // Scroll restoration happens in useLayoutEffect.
//   } catch {
//     previousScrollHeightRef.current = null;
//     loadingOlderRef.current = false;
//   }
// }, [
//   dispatch,
//   hasMore,
//   messages,
//   loadingOlderMessages,
// ]);


// // -----------------scrolling effect-----÷
// useLayoutEffect(() => {
//   const container = messagesContainerRef.current;
//   const previousHeight = previousScrollHeightRef.current;

//   if (!container || previousHeight === null) {
//     return;
//   }

//   const newHeight = container.scrollHeight;
//   const heightDifference = newHeight - previousHeight;

//   // Keep the same messages visible after older messages are prepended.
//   container.scrollTop += heightDifference;

//   // Reset pagination tracking.
//   previousScrollHeightRef.current = null;
//   loadingOlderRef.current = false;
// }, [messages]);



//   // Keep track of the latest message ID.
//   useEffect(() => {
//     lastMessageIdRef.current =
//       messages.length > 0
//         ? messages[messages.length - 1].id
//         : null;
//   }, [messages]);



//   useEffect(() => {
//   messageIdsRef.current = messages.map(
//     (message) => message.id
//   );
// }, [messages]);
// useEffect(() => {
//   let socket: WebSocket | null = null;

//   let heartbeatInterval: ReturnType<typeof setInterval> | undefined;
//   let reconnectTimeout: ReturnType<typeof setTimeout> | undefined;
//   let pongTimeout: ReturnType<typeof setTimeout> | undefined;

//   let reconnectAttempts = 0;
//   let shouldReconnect = true;

//   const clearSocketTimers = () => {
//     if (heartbeatInterval) {
//       clearInterval(heartbeatInterval);
//       heartbeatInterval = undefined;
//     }

//     if (pongTimeout) {
//       clearTimeout(pongTimeout);
//       pongTimeout = undefined;
//     }
//   };

//   const connect = () => {
//     if (!shouldReconnect) return;

//     socket = new WebSocket(USER_CHAT_WS_URL);
//     setUserChatSocket(socket);
//     socket.onopen = () => {
//       console.log("User chat WebSocket connected");

//       reconnectAttempts = 0;

//       heartbeatInterval = setInterval(() => {
//         if (socket?.readyState !== WebSocket.OPEN) return;

//         socket.send(
//           JSON.stringify({
//             event: "ping",
//             data: {},
//           })
//         );

//         // Expect a pong within 10 seconds.
//         if (pongTimeout) {
//           clearTimeout(pongTimeout);
//         }

//         pongTimeout = setTimeout(() => {
//           console.warn("WebSocket heartbeat timeout");
//           socket?.close();
//         }, 10000);
//       }, 25000);
//     };

//     socket.onmessage = (event) => {
//       try {
//                 const payload = JSON.parse(event.data);
//                 // Initial admin availability snapshot
//         if (payload.event === "presence:snapshot") {
//           if (typeof payload.data.admins_online === "boolean") {
//             setAdminOnline(payload.data.admins_online);
//           }

//           return;
//         }

//         // Admin came online
//         if (
//           payload.event === "presence:online" &&
//           payload.data.entity === "admin"
//         ) {
//           setAdminOnline(true);
//           return;
//         }

//         // Admin went offline
//         if (
//           payload.event === "presence:offline" &&
//           payload.data.entity === "admin"
//         ) {
//           setAdminOnline(false);
//           return;
//         }
//         if (payload.event === "connection:ready") {
//           console.log("User chat WebSocket authenticated");
//           return;
//         }

//   if (
//   payload.event === "message:read" &&
//   payload.data.reader_type === "admin"
// ) {
//   dispatch(
//     markUserMessagesSeen(payload.data.conversation_id)
//   );

//   return;
// }
//         if (payload.event === "message:created") {
//           dispatch(receiveUserChatMessage(payload.data));

//           if (payload.data.sender_type === "admin") {
//             dispatch(markUserChatMessagesRead());
//           }

//           return;
//         }

//         if (payload.event === "pong") {
//           if (pongTimeout) {
//             clearTimeout(pongTimeout);
//             pongTimeout = undefined;
//           }

//           return;
//         }
//       } catch (error) {
//         console.error("Invalid WebSocket message:", error);
//       }
//     };

//     socket.onerror = (error) => {
//       console.error("User chat WebSocket error:", error);
//     };

//     socket.onclose = (event) => {
//       setAdminOnline(null);
//       console.log(
//         "User chat WebSocket disconnected:",
//         event.code,
//         event.reason
//       );

//       clearSocketTimers();

//       // Authentication or origin errors need fixing, not repeated retries.
//       // if (!shouldReconnect || event.code === 4401 || event.code === 1008) {
//       //   return;
//       // }

//       if (
//           !shouldReconnect ||
//           event.code === 4401 ||
//           event.code === 1008 ||
//           (event.code === 1000 && event.reason === "User logged out")
//         ) {
//           return;
//         }
//       const delay = Math.min(
//         1000 * 2 ** reconnectAttempts,
//         30000
//       );

//       reconnectAttempts++;

//       console.log(`Reconnecting WebSocket in ${delay / 1000} seconds...`);

//       reconnectTimeout = setTimeout(() => {
//         connect();
//       }, delay);
//     };
//   };

//   connect();

//   return () => {
//     shouldReconnect = false;

//     clearSocketTimers();

//     if (reconnectTimeout) {
//       clearTimeout(reconnectTimeout);
//     }

//     socket?.close();
//   };
// }, [dispatch]);


//   useEffect(() => {
//     let active = true;
//     let pollId: ReturnType<typeof setInterval> | undefined;

//     async function initializeChat() {
//       try {
//         await dispatch(loadUserConversation()).unwrap();

//         if (!active) return;

//         const response = await dispatch(
//           loadUserMessages({ limit: 30 })
//         ).unwrap();

//         if (!active) return;

//         if (
//           response.messages.some(
//             (message) =>
//               message.sender_type === "admin" &&
//               message.read_at === null
//           )
//         ) {
//           dispatch(markUserChatMessagesRead());
//         }


//       pollId = setInterval(async () => {
//         try {
//           // Refresh conversation status.
//           await dispatch(loadUserConversation()).unwrap();

//           // Fetch only new messages.
//           const lastId = lastMessageIdRef.current;

//           const result = await dispatch(
//             loadUserMessages(
//               lastId
//                 ? { after_id: lastId, limit: 30 }
//                 : { limit: 30 }
//             )
//           ).unwrap();

//           // Mark new admin messages as read.
//           if (
//             result.messages.some(
//               (message) =>
//                 message.sender_type === "admin" &&
//                 message.read_at === null
//             )
//           ) {
//             dispatch(markUserChatMessagesRead());
//           }

//           // Synchronize read receipts for all currently loaded messages.
// const messageIds = messageIdsRef.current;

// if (messageIds.length > 0) {
//   await dispatch(
//     loadUserMessageReadStatuses(messageIds)
//   );
// }
//         } catch {
//           // Existing Redux error handling handles request failures.
//         }
//       }, 5000);


//       } catch {
//         // Errors are stored in the Redux chat state.
//       }
//     }

//     initializeChat();

//     return () => {
//       active = false;

//       if (pollId) {
//         clearInterval(pollId);
//       }

//       dispatch(clearUserChat());
//     };
//   }, [dispatch]);

// // ------------dealing with scrool effect ---------
// // useEffect(() => {
// //   const container = messagesContainerRef.current;

// //   if (!container) return;

// //   const previousCount = previousMessageCountRef.current;
// //   const currentCount = messages.length;

// //   // Ignore auto-scroll when older messages are being prepended.
// //   const olderMessagesPrepended =
// //     previousScrollHeightRef.current !== null;

// //   if (
// //     !olderMessagesPrepended &&
// //     currentCount > previousCount &&
// //     previousCount > 0
// //   ) {
// //     const distanceFromBottom =
// //       container.scrollHeight -
// //       container.scrollTop -
// //       container.clientHeight;

// //     if (distanceFromBottom < 150) {
// //       container.scrollTo({
// //         top: container.scrollHeight,
// //         behavior: "smooth",
// //       });
// //     }
// //   }

// //   previousMessageCountRef.current = currentCount;
// // }, [messages]);


// useLayoutEffect(() => {
//   const container = messagesContainerRef.current;

//   if (!container) return;

//   const currentFirstMessageId = messages[0]?.id ?? null;
//   const previousFirstMessageId = previousFirstMessageIdRef.current;

//   const olderMessagesPrepended =
//     previousFirstMessageId !== null &&
//     currentFirstMessageId !== null &&
//     currentFirstMessageId !== previousFirstMessageId;

//   const previousCount = previousMessageCountRef.current;
//   const hasNewMessages = messages.length > previousCount;

//   // Update tracking refs.
//   previousFirstMessageIdRef.current = currentFirstMessageId;
//   previousMessageCountRef.current = messages.length;

//   // Don't jump when older messages are prepended.
//   if (olderMessagesPrepended) return;

//   // Always show the latest message when a new message arrives.
//   if (hasNewMessages) {
//     container.scrollTo({
//       top: container.scrollHeight,
//       behavior: "smooth",
//     });
//   }
// }, [messages]);


//   // Send a message.
//   const handleSend = useCallback(
//     async (content: string) => {
//       await dispatch(
//         sendUserChatMessage({ content })
//       ).unwrap();
//     },
//     [dispatch]
//   );
//   // Start a new conversation by reopening the existing one.
// // const handleReopenConversation = useCallback(
// //   async () => {
// //     try {
// //       await dispatch(
// //         reopenUserChatConversation()
// //       ).unwrap();
// //     } catch {
// //       // Error is already stored in Redux.
// //     }
// //   },
// //   [dispatch]
// // );

//   const initialLoading =
//     conversationLoading ||
//     (messagesLoading && messages.length === 0);

//   return (

//   <section className="mx-auto flex h-[calc(100dvh-115px)] min-h-0 w-full max-w-5xl flex-col overflow-hidden px-4 pb-4 pt-6 sm:px-8">
//       {/* Chat heading */}
//       <header className="mb-5">
//         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
//           Conversation
//         </p>

//         <div className="mt-2 flex items-center justify-between gap-3">
//           <div>
//             <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
//               Chat with Pritam
//             </h1>

//             <p className="mt-1 text-sm text-neutral-500">
//               Ask a question or discuss a custom meeting time.
//             </p>
//             <div className="mt-2 flex items-center gap-2">
//   <span
//     className={`h-2 w-2 rounded-full ${
//       adminOnline === true
//         ? "bg-green-500"
//         : adminOnline === false
//           ? "bg-neutral-400"
//           : "bg-yellow-400 animate-pulse"
//     }`}
//   />

//   <span className="text-xs font-medium text-neutral-500">
//     {adminOnline === true
//       ? "Admin is online"
//       : adminOnline === false
//         ? "Admin is currently offline"
//         : "Checking admin availability..."}
//   </span>
// </div>
//           </div>

//           {conversation && (
//             <span
//               className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
//                 conversation.status === "open"
//                   ? "bg-green-100 text-green-700"
//                   : "bg-neutral-200 text-neutral-600"
//               }`}
//             >
//               {conversation.status === "open"
//                 ? "Open"
//                 : "Closed"}
//             </span>
//           )}
//         </div>
//       </header>

//       {/* Chat window */}
// <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
//         {/* Messages */}
//         {/* <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6"> */}
//       <div
//   ref={messagesContainerRef}
//   onScroll={handleMessagesScroll}
//    data-lenis-prevent
//   // className="min-h-0 flex-1 overflow-y-scroll overscroll-contain p-4 sm:p-6"
//   className="h-0 min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6"
// >

//           {initialLoading ? (
//             <div className="flex h-full min-h-48 items-center justify-center">
//               <p className="text-sm text-neutral-500">
//                 Loading conversation...
//               </p>
//             </div>
//           ) : messages.length === 0 ? (
//             <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
//               <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-2xl">
//                 <span>💬</span>
//               </div>

//               <h2 className="font-semibold text-neutral-900">
//                 {conversation?.status === "closed"
//                   ? "Conversation closed"
//                   : "Start a conversation"}
//               </h2>

//               <p className="mt-2 max-w-xs text-sm text-neutral-500">
//                 {conversation?.status === "closed"
//                   ? "This conversation has been closed. You can view your previous messages."
//                   : "Send your first message. You can ask questions or discuss your appointment."}
//               </p>
//             </div>
//           ) : (
//             // <div className="space-y-4">
//             //   {messages.map((message) => (
//             //     <MessageBubble
//             //       key={message.id}
//             //       message={message}
//             //     />
//             //   ))}

//             //   <div ref={messagesEndRef} />
//             // </div>


// <div className="space-y-4">
//   {messages.map((message, index) => {
//     const currentDate = formatMessageDate(message.created_at);

//     const previousDate =
//       index > 0
//         ? formatMessageDate(messages[index - 1].created_at)
//         : null;

//     const showDateSeparator = currentDate !== previousDate;

//     return (
//       <div key={message.id}>
//         {showDateSeparator && (
//           <div className="my-6 flex justify-center">
//             <span className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600 shadow-sm">
//               {currentDate}
//             </span>
//           </div>
//         )}

//         <MessageBubble message={message} />
//       </div>
//     );
//   })}

//   <div ref={messagesEndRef} />
// </div>

//           )}
//         </div>

//         {/* Error message */}
//         {error && (
//           <div
//             role="alert"
//             className="flex items-center justify-between gap-3 border-t border-red-100 bg-red-50 px-4 py-2"
//           >
//             <p className="text-xs text-red-600">
//               {error}
//             </p>

//             <button
//               type="button"
//               onClick={() => dispatch(clearChatError())}
//               className="shrink-0 text-xs font-medium text-red-700"
//             >
//               Dismiss
//             </button>
//           </div>
//         )}

       

//         {/* {conversation?.status === "closed" && (
//   <div className="border-t border-neutral-200 bg-neutral-50 px-4 py-4 text-center">
//     <p className="text-sm font-medium text-neutral-800">
//       This conversation is closed.
//     </p>
//     <p className="mt-1 text-xs text-neutral-500">
//       You can view your previous messages, but cannot send new ones.
//     </p>
//   </div>
// )} */}

// {conversation?.status === "closed" && (
//   <div className="border-t border-neutral-200 bg-neutral-50 px-4 py-4 text-center">
//     <p className="text-sm font-medium text-neutral-800">
//       This conversation is closed.
//     </p>
//     <p className="mt-1 text-xs text-neutral-500">
//       You can view your previous messages, but cannot send new ones.
//       Please contact support if you need further assistance.
//     </p>
//   </div>
// )}
// <MessageComposer
//   onSend={handleSend}
//   sending={sendingMessage}
//   disabled={initialLoading || conversation?.status === "closed"}
// />

//       </div>
//     </section>
//   );
// }










// src/features/user/pages/UserChat.tsx
// Design pass only: all hooks, effects, WebSocket handling and thunk calls are
// unchanged. Only the JSX classNames/markup and the CSS import changed (plus the
// removal of commented-out dead code).

// import {
//   USER_CHAT_WS_URL,
//   setUserChatSocket,
// } from "../../../services/websocket";

// import {
//   receiveUserChatMessage,
//   markUserMessagesSeen,
// } from "../../chat/chatSlice";

// import {
//   useCallback,
//   useEffect,
//   useLayoutEffect,
//   useRef,
//   useState,
// } from "react";
// import MessageBubble from "../../chat/components/MessageBubble";
// import MessageComposer from "../../chat/components/MessageComposer";

// import {
//   loadUserConversation,
//   loadUserMessages,
//   sendUserChatMessage,
//   markUserChatMessagesRead,
//   loadUserMessageReadStatuses,
// } from "../../chat/chatThunks";
// import {
//   clearChatError,
//   clearUserChat,
// } from "../../chat/chatSlice";

// import {
//   useAppDispatch,
//   useAppSelector,
// } from "../../../store/store";

// import "./UserChat.css";

// function getDateKey(value: Date) {
//   const parts = new Intl.DateTimeFormat("en-CA", {
//     timeZone: "Asia/Kolkata",
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit",
//   }).formatToParts(value);

//   const year = parts.find((part) => part.type === "year")!.value;
//   const month = parts.find((part) => part.type === "month")!.value;
//   const day = parts.find((part) => part.type === "day")!.value;

//   return `${year}-${month}-${day}`;
// }

// function formatMessageDate(value: string) {
//   const messageDate = new Date(value);
//   const today = new Date();

//   const yesterday = new Date();
//   yesterday.setDate(yesterday.getDate() - 1);

//   const messageKey = getDateKey(messageDate);

//   if (messageKey === getDateKey(today)) {
//     return "Today";
//   }

//   if (messageKey === getDateKey(yesterday)) {
//     return "Yesterday";
//   }

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     timeZone: "Asia/Kolkata",
//   }).format(messageDate);
// }

// export default function UserChat() {
//   const dispatch = useAppDispatch();
//   const [adminOnline, setAdminOnline] = useState<boolean | null>(null);

//   useEffect(() => {
//     console.log("🟢 UserChat MOUNTED");

//     return () => {
//       console.log("🔴 UserChat UNMOUNTED");
//     };
//   }, []);

//   const {
//     conversation,
//     messages,
//     conversationLoading,
//     messagesLoading,
//     loadingOlderMessages,
//     hasMore,
//     sendingMessage,
//     error,
//   } = useAppSelector((state) => state.chat);

//   useEffect(() => {
//     console.log("Messages updated:", messages.length);
//   }, [messages]);

//   const messagesContainerRef = useRef<HTMLDivElement>(null);
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const previousMessageCountRef = useRef(0);
//   const lastMessageIdRef = useRef<number | null>(null);
//   const messageIdsRef = useRef<number[]>([]);
//   // Older-message pagination
//   const loadingOlderRef = useRef(false);
//   const previousScrollHeightRef = useRef<number | null>(null);

//   const previousFirstMessageIdRef = useRef<number | null>(null);

//   useEffect(() => {
//     const container = messagesContainerRef.current;
//     if (!container) return;

//     const handleWheel = (event: WheelEvent) => {
//       console.log("WHEEL EVENT", {
//         target: (event.target as HTMLElement).tagName,
//         currentTarget: event.currentTarget,
//         defaultPrevented: event.defaultPrevented,
//         deltaY: event.deltaY,
//         scrollTop: container.scrollTop,
//       });
//     };

//     container.addEventListener("wheel", handleWheel, {
//       passive: true,
//     });

//     return () => {
//       container.removeEventListener("wheel", handleWheel);
//     };
//   }, []);

//   useEffect(() => {
//     const container = messagesContainerRef.current;

//     if (!container) return;

//     const elements = [];
//     let element: HTMLElement | null = container;

//     while (element && elements.length < 7) {
//       const styles = window.getComputedStyle(element);

//       elements.push({
//         element: element.tagName,
//         className: element.className,
//         clientHeight: element.clientHeight,
//         scrollHeight: element.scrollHeight,
//         overflowY: styles.overflowY,
//         minHeight: styles.minHeight,
//         height: styles.height,
//         display: styles.display,
//       });

//       element = element.parentElement;
//     }

//     console.log("CHAT SCROLL DIMENSIONS");
//     console.table(elements);
//   }, [messages]);

//   const handleMessagesScroll = useCallback(async () => {
//     const container = messagesContainerRef.current;

//     if (
//       !container ||
//       !hasMore ||
//       messages.length === 0 ||
//       loadingOlderRef.current ||
//       loadingOlderMessages
//     ) {
//       return;
//     }

//     if (container.scrollTop > 100) {
//       return;
//     }

//     const firstMessageId = messages[0].id;

//     loadingOlderRef.current = true;
//     previousScrollHeightRef.current = container.scrollHeight;

//     try {
//       await dispatch(
//         loadUserMessages({
//           before_id: firstMessageId,
//           limit: 30,
//         })
//       ).unwrap();

//       // Scroll restoration happens in useLayoutEffect.
//     } catch {
//       previousScrollHeightRef.current = null;
//       loadingOlderRef.current = false;
//     }
//   }, [
//     dispatch,
//     hasMore,
//     messages,
//     loadingOlderMessages,
//   ]);

//   // ----------------- scrolling effect -----------------
//   useLayoutEffect(() => {
//     const container = messagesContainerRef.current;
//     const previousHeight = previousScrollHeightRef.current;

//     if (!container || previousHeight === null) {
//       return;
//     }

//     const newHeight = container.scrollHeight;
//     const heightDifference = newHeight - previousHeight;

//     // Keep the same messages visible after older messages are prepended.
//     container.scrollTop += heightDifference;

//     // Reset pagination tracking.
//     previousScrollHeightRef.current = null;
//     loadingOlderRef.current = false;
//   }, [messages]);

//   // Keep track of the latest message ID.
//   useEffect(() => {
//     lastMessageIdRef.current =
//       messages.length > 0
//         ? messages[messages.length - 1].id
//         : null;
//   }, [messages]);

//   useEffect(() => {
//     messageIdsRef.current = messages.map(
//       (message) => message.id
//     );
//   }, [messages]);

//   useEffect(() => {
//     let socket: WebSocket | null = null;

//     let heartbeatInterval: ReturnType<typeof setInterval> | undefined;
//     let reconnectTimeout: ReturnType<typeof setTimeout> | undefined;
//     let pongTimeout: ReturnType<typeof setTimeout> | undefined;

//     let reconnectAttempts = 0;
//     let shouldReconnect = true;

//     const clearSocketTimers = () => {
//       if (heartbeatInterval) {
//         clearInterval(heartbeatInterval);
//         heartbeatInterval = undefined;
//       }

//       if (pongTimeout) {
//         clearTimeout(pongTimeout);
//         pongTimeout = undefined;
//       }
//     };

//     const connect = () => {
//       if (!shouldReconnect) return;

//       socket = new WebSocket(USER_CHAT_WS_URL);
//       setUserChatSocket(socket);
//       socket.onopen = () => {
//         console.log("User chat WebSocket connected");

//         reconnectAttempts = 0;

//         heartbeatInterval = setInterval(() => {
//           if (socket?.readyState !== WebSocket.OPEN) return;

//           socket.send(
//             JSON.stringify({
//               event: "ping",
//               data: {},
//             })
//           );

//           // Expect a pong within 10 seconds.
//           if (pongTimeout) {
//             clearTimeout(pongTimeout);
//           }

//           pongTimeout = setTimeout(() => {
//             console.warn("WebSocket heartbeat timeout");
//             socket?.close();
//           }, 10000);
//         }, 25000);
//       };

//       socket.onmessage = (event) => {
//         try {
//           const payload = JSON.parse(event.data);
//           // Initial admin availability snapshot
//           if (payload.event === "presence:snapshot") {
//             if (typeof payload.data.admins_online === "boolean") {
//               setAdminOnline(payload.data.admins_online);
//             }

//             return;
//           }

//           // Admin came online
//           if (
//             payload.event === "presence:online" &&
//             payload.data.entity === "admin"
//           ) {
//             setAdminOnline(true);
//             return;
//           }

//           // Admin went offline
//           if (
//             payload.event === "presence:offline" &&
//             payload.data.entity === "admin"
//           ) {
//             setAdminOnline(false);
//             return;
//           }
//           if (payload.event === "connection:ready") {
//             console.log("User chat WebSocket authenticated");
//             return;
//           }

//           if (
//             payload.event === "message:read" &&
//             payload.data.reader_type === "admin"
//           ) {
//             dispatch(
//               markUserMessagesSeen(payload.data.conversation_id)
//             );

//             return;
//           }
//           if (payload.event === "message:created") {
//             dispatch(receiveUserChatMessage(payload.data));

//             if (payload.data.sender_type === "admin") {
//               dispatch(markUserChatMessagesRead());
//             }

//             return;
//           }

//           if (payload.event === "pong") {
//             if (pongTimeout) {
//               clearTimeout(pongTimeout);
//               pongTimeout = undefined;
//             }

//             return;
//           }
//         } catch (error) {
//           console.error("Invalid WebSocket message:", error);
//         }
//       };

//       socket.onerror = (error) => {
//         console.error("User chat WebSocket error:", error);
//       };

//       socket.onclose = (event) => {
//         setAdminOnline(null);
//         console.log(
//           "User chat WebSocket disconnected:",
//           event.code,
//           event.reason
//         );

//         clearSocketTimers();

//         // Authentication or origin errors need fixing, not repeated retries.
//         if (
//           !shouldReconnect ||
//           event.code === 4401 ||
//           event.code === 1008 ||
//           (event.code === 1000 && event.reason === "User logged out")
//         ) {
//           return;
//         }
//         const delay = Math.min(
//           1000 * 2 ** reconnectAttempts,
//           30000
//         );

//         reconnectAttempts++;

//         console.log(`Reconnecting WebSocket in ${delay / 1000} seconds...`);

//         reconnectTimeout = setTimeout(() => {
//           connect();
//         }, delay);
//       };
//     };

//     connect();

//     return () => {
//       shouldReconnect = false;

//       clearSocketTimers();

//       if (reconnectTimeout) {
//         clearTimeout(reconnectTimeout);
//       }

//       socket?.close();
//     };
//   }, [dispatch]);

//   useEffect(() => {
//     let active = true;
//     let pollId: ReturnType<typeof setInterval> | undefined;

//     async function initializeChat() {
//       try {
//         await dispatch(loadUserConversation()).unwrap();

//         if (!active) return;

//         const response = await dispatch(
//           loadUserMessages({ limit: 30 })
//         ).unwrap();

//         if (!active) return;

//         if (
//           response.messages.some(
//             (message) =>
//               message.sender_type === "admin" &&
//               message.read_at === null
//           )
//         ) {
//           dispatch(markUserChatMessagesRead());
//         }

//         pollId = setInterval(async () => {
//           try {
//             // Refresh conversation status.
//             await dispatch(loadUserConversation()).unwrap();

//             // Fetch only new messages.
//             const lastId = lastMessageIdRef.current;

//             const result = await dispatch(
//               loadUserMessages(
//                 lastId
//                   ? { after_id: lastId, limit: 30 }
//                   : { limit: 30 }
//               )
//             ).unwrap();

//             // Mark new admin messages as read.
//             if (
//               result.messages.some(
//                 (message) =>
//                   message.sender_type === "admin" &&
//                   message.read_at === null
//               )
//             ) {
//               dispatch(markUserChatMessagesRead());
//             }

//             // Synchronize read receipts for all currently loaded messages.
//             const messageIds = messageIdsRef.current;

//             if (messageIds.length > 0) {
//               await dispatch(
//                 loadUserMessageReadStatuses(messageIds)
//               );
//             }
//           } catch {
//             // Existing Redux error handling handles request failures.
//           }
//         }, 5000);
//       } catch {
//         // Errors are stored in the Redux chat state.
//       }
//     }

//     initializeChat();

//     return () => {
//       active = false;

//       if (pollId) {
//         clearInterval(pollId);
//       }

//       dispatch(clearUserChat());
//     };
//   }, [dispatch]);

//   useLayoutEffect(() => {
//     const container = messagesContainerRef.current;

//     if (!container) return;

//     const currentFirstMessageId = messages[0]?.id ?? null;
//     const previousFirstMessageId = previousFirstMessageIdRef.current;

//     const olderMessagesPrepended =
//       previousFirstMessageId !== null &&
//       currentFirstMessageId !== null &&
//       currentFirstMessageId !== previousFirstMessageId;

//     const previousCount = previousMessageCountRef.current;
//     const hasNewMessages = messages.length > previousCount;

//     // Update tracking refs.
//     previousFirstMessageIdRef.current = currentFirstMessageId;
//     previousMessageCountRef.current = messages.length;

//     // Don't jump when older messages are prepended.
//     if (olderMessagesPrepended) return;

//     // Always show the latest message when a new message arrives.
//     if (hasNewMessages) {
//       container.scrollTo({
//         top: container.scrollHeight,
//         behavior: "smooth",
//       });
//     }
//   }, [messages]);

//   // Send a message.
//   const handleSend = useCallback(
//     async (content: string) => {
//       await dispatch(
//         sendUserChatMessage({ content })
//       ).unwrap();
//     },
//     [dispatch]
//   );

//   const initialLoading =
//     conversationLoading ||
//     (messagesLoading && messages.length === 0);

//   return (
//     <section className="uc">
//       <div className="uc-shell">
//         {/* Header bar */}
//         <header className="uc-header">
//           <div className="uc-avatar" aria-hidden="true">
//             P
//           </div>

//           <div className="uc-header-text">
//             <h1 className="uc-title">Chat with Pritam</h1>

//             <p className="uc-subtitle">
//               Ask a question or discuss a custom meeting time.
//             </p>

//             <div className="uc-presence">
//               <span
//                 className={`uc-presence__dot ${
//                   adminOnline === true
//                     ? "is-online"
//                     : adminOnline === false
//                       ? "is-offline"
//                       : "is-checking"
//                 }`}
//               />

//               <span className="uc-presence__text">
//                 {adminOnline === true
//                   ? "Admin is online"
//                   : adminOnline === false
//                     ? "Admin is currently offline"
//                     : "Checking admin availability..."}
//               </span>
//             </div>
//           </div>

//           {conversation && (
//             <span
//               className={`uc-status ${
//                 conversation.status === "open"
//                   ? "uc-status--open"
//                   : "uc-status--closed"
//               }`}
//             >
//               {conversation.status === "open" ? "Open" : "Closed"}
//             </span>
//           )}
//         </header>

//         {/* Messages (scroll container) */}
//         <div
//           ref={messagesContainerRef}
//           onScroll={handleMessagesScroll}
//           data-lenis-prevent
//           className="uc-messages"
//         >
//           {initialLoading ? (
//             <div className="uc-state">
//               <div className="uc-spinner" aria-hidden="true" />
//               <p>Loading conversation...</p>
//             </div>
//           ) : messages.length === 0 ? (
//             <div className="uc-state">
//               <div className="uc-state-icon" aria-hidden="true">
//                 <svg
//                   width="28"
//                   height="28"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 >
//                   <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
//                 </svg>
//               </div>

//               <h2>
//                 {conversation?.status === "closed"
//                   ? "Conversation closed"
//                   : "Start a conversation"}
//               </h2>

//               <p>
//                 {conversation?.status === "closed"
//                   ? "This conversation has been closed. You can view your previous messages."
//                   : "Send your first message. You can ask questions or discuss your appointment."}
//               </p>
//             </div>
//           ) : (
//             <div className="uc-thread">
//               {messages.map((message, index) => {
//                 const currentDate = formatMessageDate(message.created_at);

//                 const previousDate =
//                   index > 0
//                     ? formatMessageDate(messages[index - 1].created_at)
//                     : null;

//                 const showDateSeparator = currentDate !== previousDate;

//                 return (
//                   <div key={message.id}>
//                     {showDateSeparator && (
//                       <div className="uc-date">
//                         <span>{currentDate}</span>
//                       </div>
//                     )}

//                     <MessageBubble message={message} />
//                   </div>
//                 );
//               })}

//               <div ref={messagesEndRef} />
//             </div>
//           )}
//         </div>

//         {/* Error message */}
//         {error && (
//           <div role="alert" className="uc-error">
//             <p>{error}</p>

//             <button type="button" onClick={() => dispatch(clearChatError())}>
//               Dismiss
//             </button>
//           </div>
//         )}

//         {/* Closed banner */}
//         {conversation?.status === "closed" && (
//           <div className="uc-closed">
//             <strong>This conversation is closed.</strong>
//             <span>
//               You can view your previous messages, but cannot send new ones.
//               Please contact support if you need further assistance.
//             </span>
//           </div>
//         )}

//         <MessageComposer
//           onSend={handleSend}
//           sending={sendingMessage}
//           disabled={initialLoading || conversation?.status === "closed"}
//         />
//       </div>
//     </section>
//   );
// }






















// // src/features/user/pages/UserChat.tsx
// // Design pass only: all hooks, effects, WebSocket handling and thunk calls are
// // unchanged. Only the JSX classNames/markup and the CSS import changed (plus the
// // removal of commented-out dead code).

// import {
//   USER_CHAT_WS_URL,
//   setUserChatSocket,
// } from "../../../services/websocket";

// import {
//   receiveUserChatMessage,
//   markUserMessagesSeen,
// } from "../../chat/chatSlice";

// import {
//   useCallback,
//   useEffect,
//   useLayoutEffect,
//   useRef,
//   useState,
// } from "react";
// import MessageBubble from "../../chat/components/MessageBubble";
// import MessageComposer from "../../chat/components/MessageComposer";

// import {
//   loadUserConversation,
//   loadUserMessages,
//   sendUserChatMessage,
//   markUserChatMessagesRead,
//   loadUserMessageReadStatuses,
// } from "../../chat/chatThunks";
// import {
//   clearChatError,
//   clearUserChat,
// } from "../../chat/chatSlice";

// import {
//   useAppDispatch,
//   useAppSelector,
// } from "../../../store/store";

// import "./UserChat.css";

// function getDateKey(value: Date) {
//   const parts = new Intl.DateTimeFormat("en-CA", {
//     timeZone: "Asia/Kolkata",
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit",
//   }).formatToParts(value);

//   const year = parts.find((part) => part.type === "year")!.value;
//   const month = parts.find((part) => part.type === "month")!.value;
//   const day = parts.find((part) => part.type === "day")!.value;

//   return `${year}-${month}-${day}`;
// }

// function formatMessageDate(value: string) {
//   const messageDate = new Date(value);
//   const today = new Date();

//   const yesterday = new Date();
//   yesterday.setDate(yesterday.getDate() - 1);

//   const messageKey = getDateKey(messageDate);

//   if (messageKey === getDateKey(today)) {
//     return "Today";
//   }

//   if (messageKey === getDateKey(yesterday)) {
//     return "Yesterday";
//   }

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     timeZone: "Asia/Kolkata",
//   }).format(messageDate);
// }

// // ---------- Day / night theme ----------
// type ChatTheme = "light" | "dark";

// const CHAT_THEME_KEY = "chat-theme";

// // Saved choice first; otherwise follow the device's light/dark setting.
// function getInitialTheme(): ChatTheme {
//   try {
//     const saved = localStorage.getItem(CHAT_THEME_KEY);
//     if (saved === "light" || saved === "dark") return saved;
//   } catch {
//     // Storage can be unavailable (private mode); fall through to the default.
//   }

//   return window.matchMedia?.("(prefers-color-scheme: dark)").matches
//     ? "dark"
//     : "light";
// }

// function SunIcon() {
//   return (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2.4"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       aria-hidden="true"
//     >
//       <circle cx="12" cy="12" r="4" />
//       <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
//     </svg>
//   );
// }

// function MoonIcon() {
//   return (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       fill="currentColor"
//       aria-hidden="true"
//     >
//       <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
//     </svg>
//   );
// }

// export default function UserChat() {
//   const dispatch = useAppDispatch();
//   const [adminOnline, setAdminOnline] = useState<boolean | null>(null);
//   const [theme, setTheme] = useState<ChatTheme>(getInitialTheme);

//   // Remember the visitor's day/night choice.
//   useEffect(() => {
//     try {
//       localStorage.setItem(CHAT_THEME_KEY, theme);
//     } catch {
//       // Ignore storage errors.
//     }
//   }, [theme]);

//   useEffect(() => {
//     console.log("🟢 UserChat MOUNTED");

//     return () => {
//       console.log("🔴 UserChat UNMOUNTED");
//     };
//   }, []);

//   const {
//     conversation,
//     messages,
//     conversationLoading,
//     messagesLoading,
//     loadingOlderMessages,
//     hasMore,
//     sendingMessage,
//     error,
//   } = useAppSelector((state) => state.chat);

//   useEffect(() => {
//     console.log("Messages updated:", messages.length);
//   }, [messages]);

//   const messagesContainerRef = useRef<HTMLDivElement>(null);
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const previousMessageCountRef = useRef(0);
//   const lastMessageIdRef = useRef<number | null>(null);
//   const messageIdsRef = useRef<number[]>([]);
//   // Older-message pagination
//   const loadingOlderRef = useRef(false);
//   const previousScrollHeightRef = useRef<number | null>(null);

//   const previousFirstMessageIdRef = useRef<number | null>(null);

//   useEffect(() => {
//     const container = messagesContainerRef.current;
//     if (!container) return;

//     const handleWheel = (event: WheelEvent) => {
//       console.log("WHEEL EVENT", {
//         target: (event.target as HTMLElement).tagName,
//         currentTarget: event.currentTarget,
//         defaultPrevented: event.defaultPrevented,
//         deltaY: event.deltaY,
//         scrollTop: container.scrollTop,
//       });
//     };

//     container.addEventListener("wheel", handleWheel, {
//       passive: true,
//     });

//     return () => {
//       container.removeEventListener("wheel", handleWheel);
//     };
//   }, []);

//   useEffect(() => {
//     const container = messagesContainerRef.current;

//     if (!container) return;

//     const elements = [];
//     let element: HTMLElement | null = container;

//     while (element && elements.length < 7) {
//       const styles = window.getComputedStyle(element);

//       elements.push({
//         element: element.tagName,
//         className: element.className,
//         clientHeight: element.clientHeight,
//         scrollHeight: element.scrollHeight,
//         overflowY: styles.overflowY,
//         minHeight: styles.minHeight,
//         height: styles.height,
//         display: styles.display,
//       });

//       element = element.parentElement;
//     }

//     console.log("CHAT SCROLL DIMENSIONS");
//     console.table(elements);
//   }, [messages]);

//   const handleMessagesScroll = useCallback(async () => {
//     const container = messagesContainerRef.current;

//     if (
//       !container ||
//       !hasMore ||
//       messages.length === 0 ||
//       loadingOlderRef.current ||
//       loadingOlderMessages
//     ) {
//       return;
//     }

//     if (container.scrollTop > 100) {
//       return;
//     }

//     const firstMessageId = messages[0].id;

//     loadingOlderRef.current = true;
//     previousScrollHeightRef.current = container.scrollHeight;

//     try {
//       await dispatch(
//         loadUserMessages({
//           before_id: firstMessageId,
//           limit: 30,
//         })
//       ).unwrap();

//       // Scroll restoration happens in useLayoutEffect.
//     } catch {
//       previousScrollHeightRef.current = null;
//       loadingOlderRef.current = false;
//     }
//   }, [
//     dispatch,
//     hasMore,
//     messages,
//     loadingOlderMessages,
//   ]);

//   // ----------------- scrolling effect -----------------
//   useLayoutEffect(() => {
//     const container = messagesContainerRef.current;
//     const previousHeight = previousScrollHeightRef.current;

//     if (!container || previousHeight === null) {
//       return;
//     }

//     const newHeight = container.scrollHeight;
//     const heightDifference = newHeight - previousHeight;

//     // Keep the same messages visible after older messages are prepended.
//     container.scrollTop += heightDifference;

//     // Reset pagination tracking.
//     previousScrollHeightRef.current = null;
//     loadingOlderRef.current = false;
//   }, [messages]);

//   // Keep track of the latest message ID.
//   useEffect(() => {
//     lastMessageIdRef.current =
//       messages.length > 0
//         ? messages[messages.length - 1].id
//         : null;
//   }, [messages]);

//   useEffect(() => {
//     messageIdsRef.current = messages.map(
//       (message) => message.id
//     );
//   }, [messages]);

//   useEffect(() => {
//     let socket: WebSocket | null = null;

//     let heartbeatInterval: ReturnType<typeof setInterval> | undefined;
//     let reconnectTimeout: ReturnType<typeof setTimeout> | undefined;
//     let pongTimeout: ReturnType<typeof setTimeout> | undefined;

//     let reconnectAttempts = 0;
//     let shouldReconnect = true;

//     const clearSocketTimers = () => {
//       if (heartbeatInterval) {
//         clearInterval(heartbeatInterval);
//         heartbeatInterval = undefined;
//       }

//       if (pongTimeout) {
//         clearTimeout(pongTimeout);
//         pongTimeout = undefined;
//       }
//     };

//     const connect = () => {
//       if (!shouldReconnect) return;

//       socket = new WebSocket(USER_CHAT_WS_URL);
//       setUserChatSocket(socket);
//       socket.onopen = () => {
//         console.log("User chat WebSocket connected");

//         reconnectAttempts = 0;

//         heartbeatInterval = setInterval(() => {
//           if (socket?.readyState !== WebSocket.OPEN) return;

//           socket.send(
//             JSON.stringify({
//               event: "ping",
//               data: {},
//             })
//           );

//           // Expect a pong within 10 seconds.
//           if (pongTimeout) {
//             clearTimeout(pongTimeout);
//           }

//           pongTimeout = setTimeout(() => {
//             console.warn("WebSocket heartbeat timeout");
//             socket?.close();
//           }, 10000);
//         }, 25000);
//       };

//       socket.onmessage = (event) => {
//         try {
//           const payload = JSON.parse(event.data);
//           // Initial admin availability snapshot
//           if (payload.event === "presence:snapshot") {
//             if (typeof payload.data.admins_online === "boolean") {
//               setAdminOnline(payload.data.admins_online);
//             }

//             return;
//           }

//           // Admin came online
//           if (
//             payload.event === "presence:online" &&
//             payload.data.entity === "admin"
//           ) {
//             setAdminOnline(true);
//             return;
//           }

//           // Admin went offline
//           if (
//             payload.event === "presence:offline" &&
//             payload.data.entity === "admin"
//           ) {
//             setAdminOnline(false);
//             return;
//           }
//           if (payload.event === "connection:ready") {
//             console.log("User chat WebSocket authenticated");
//             return;
//           }

//           if (
//             payload.event === "message:read" &&
//             payload.data.reader_type === "admin"
//           ) {
//             dispatch(
//               markUserMessagesSeen(payload.data.conversation_id)
//             );

//             return;
//           }
//           if (payload.event === "message:created") {
//             dispatch(receiveUserChatMessage(payload.data));

//             if (payload.data.sender_type === "admin") {
//               dispatch(markUserChatMessagesRead());
//             }

//             return;
//           }

//           if (payload.event === "pong") {
//             if (pongTimeout) {
//               clearTimeout(pongTimeout);
//               pongTimeout = undefined;
//             }

//             return;
//           }
//         } catch (error) {
//           console.error("Invalid WebSocket message:", error);
//         }
//       };

//       socket.onerror = (error) => {
//         console.error("User chat WebSocket error:", error);
//       };

//       socket.onclose = (event) => {
//         setAdminOnline(null);
//         console.log(
//           "User chat WebSocket disconnected:",
//           event.code,
//           event.reason
//         );

//         clearSocketTimers();

//         // Authentication or origin errors need fixing, not repeated retries.
//         if (
//           !shouldReconnect ||
//           event.code === 4401 ||
//           event.code === 1008 ||
//           (event.code === 1000 && event.reason === "User logged out")
//         ) {
//           return;
//         }
//         const delay = Math.min(
//           1000 * 2 ** reconnectAttempts,
//           30000
//         );

//         reconnectAttempts++;

//         console.log(`Reconnecting WebSocket in ${delay / 1000} seconds...`);

//         reconnectTimeout = setTimeout(() => {
//           connect();
//         }, delay);
//       };
//     };

//     connect();

//     return () => {
//       shouldReconnect = false;

//       clearSocketTimers();

//       if (reconnectTimeout) {
//         clearTimeout(reconnectTimeout);
//       }

//       socket?.close();
//     };
//   }, [dispatch]);

//   useEffect(() => {
//     let active = true;
//     let pollId: ReturnType<typeof setInterval> | undefined;

//     async function initializeChat() {
//       try {
//         await dispatch(loadUserConversation()).unwrap();

//         if (!active) return;

//         const response = await dispatch(
//           loadUserMessages({ limit: 30 })
//         ).unwrap();

//         if (!active) return;

//         if (
//           response.messages.some(
//             (message) =>
//               message.sender_type === "admin" &&
//               message.read_at === null
//           )
//         ) {
//           dispatch(markUserChatMessagesRead());
//         }

//         pollId = setInterval(async () => {
//           try {
//             // Refresh conversation status.
//             await dispatch(loadUserConversation()).unwrap();

//             // Fetch only new messages.
//             const lastId = lastMessageIdRef.current;

//             const result = await dispatch(
//               loadUserMessages(
//                 lastId
//                   ? { after_id: lastId, limit: 30 }
//                   : { limit: 30 }
//               )
//             ).unwrap();

//             // Mark new admin messages as read.
//             if (
//               result.messages.some(
//                 (message) =>
//                   message.sender_type === "admin" &&
//                   message.read_at === null
//               )
//             ) {
//               dispatch(markUserChatMessagesRead());
//             }

//             // Synchronize read receipts for all currently loaded messages.
//             const messageIds = messageIdsRef.current;

//             if (messageIds.length > 0) {
//               await dispatch(
//                 loadUserMessageReadStatuses(messageIds)
//               );
//             }
//           } catch {
//             // Existing Redux error handling handles request failures.
//           }
//         }, 5000);
//       } catch {
//         // Errors are stored in the Redux chat state.
//       }
//     }

//     initializeChat();

//     return () => {
//       active = false;

//       if (pollId) {
//         clearInterval(pollId);
//       }

//       dispatch(clearUserChat());
//     };
//   }, [dispatch]);

//   useLayoutEffect(() => {
//     const container = messagesContainerRef.current;

//     if (!container) return;

//     const currentFirstMessageId = messages[0]?.id ?? null;
//     const previousFirstMessageId = previousFirstMessageIdRef.current;

//     const olderMessagesPrepended =
//       previousFirstMessageId !== null &&
//       currentFirstMessageId !== null &&
//       currentFirstMessageId !== previousFirstMessageId;

//     const previousCount = previousMessageCountRef.current;
//     const hasNewMessages = messages.length > previousCount;

//     // Update tracking refs.
//     previousFirstMessageIdRef.current = currentFirstMessageId;
//     previousMessageCountRef.current = messages.length;

//     // Don't jump when older messages are prepended.
//     if (olderMessagesPrepended) return;

//     // Always show the latest message when a new message arrives.
//     if (hasNewMessages) {
//       container.scrollTo({
//         top: container.scrollHeight,
//         behavior: "smooth",
//       });
//     }
//   }, [messages]);

//   // Send a message.
//   const handleSend = useCallback(
//     async (content: string) => {
//       await dispatch(
//         sendUserChatMessage({ content })
//       ).unwrap();
//     },
//     [dispatch]
//   );

//   const initialLoading =
//     conversationLoading ||
//     (messagesLoading && messages.length === 0);

//   return (
//     <section className="uc" data-theme={theme}>
//       <div className="uc-shell">
//         {/* Header bar */}
//         <header className="uc-header">
//           <div className="uc-avatar" aria-hidden="true">
//             P
//           </div>

//           <div className="uc-header-text">
//             <h1 className="uc-title">Chat with Pritam</h1>

//             <p className="uc-subtitle">
//               Ask a question or discuss a custom meeting time.
//             </p>

//             <div className="uc-presence">
//               <span
//                 className={`uc-presence__dot ${
//                   adminOnline === true
//                     ? "is-online"
//                     : adminOnline === false
//                       ? "is-offline"
//                       : "is-checking"
//                 }`}
//               />

//               <span className="uc-presence__text">
//                 {adminOnline === true
//                   ? "Admin is online"
//                   : adminOnline === false
//                     ? "Admin is currently offline"
//                     : "Checking admin availability..."}
//               </span>
//             </div>
//           </div>

//           <div className="uc-header-actions">
//             {conversation && (
//               <span
//                 className={`uc-status ${
//                   conversation.status === "open"
//                     ? "uc-status--open"
//                     : "uc-status--closed"
//                 }`}
//               >
//                 {conversation.status === "open" ? "Open" : "Closed"}
//               </span>
//             )}

//             {/* Day / night switch */}
//             <button
//               type="button"
//               role="switch"
//               aria-checked={theme === "dark"}
//               aria-label={
//                 theme === "dark"
//                   ? "Switch to day mode"
//                   : "Switch to night mode"
//               }
//               title={theme === "dark" ? "Day mode" : "Night mode"}
//               className="uc-theme-toggle"
//               onClick={() =>
//                 setTheme((current) =>
//                   current === "dark" ? "light" : "dark"
//                 )
//               }
//             >
//               <span className="uc-theme-toggle__thumb">
//                 {theme === "dark" ? <MoonIcon /> : <SunIcon />}
//               </span>
//             </button>
//           </div>
//         </header>

//         {/* Messages (scroll container) */}
//         <div
//           ref={messagesContainerRef}
//           onScroll={handleMessagesScroll}
//           data-lenis-prevent
//           className="uc-messages"
//         >
//           {initialLoading ? (
//             <div className="uc-state">
//               <div className="uc-spinner" aria-hidden="true" />
//               <p>Loading conversation...</p>
//             </div>
//           ) : messages.length === 0 ? (
//             <div className="uc-state">
//               <div className="uc-state-icon" aria-hidden="true">
//                 <svg
//                   width="28"
//                   height="28"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 >
//                   <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
//                 </svg>
//               </div>

//               <h2>
//                 {conversation?.status === "closed"
//                   ? "Conversation closed"
//                   : "Start a conversation"}
//               </h2>

//               <p>
//                 {conversation?.status === "closed"
//                   ? "This conversation has been closed. You can view your previous messages."
//                   : "Send your first message. You can ask questions or discuss your appointment."}
//               </p>
//             </div>
//           ) : (
//             <div className="uc-thread">
//               {messages.map((message, index) => {
//                 const currentDate = formatMessageDate(message.created_at);

//                 const previousDate =
//                   index > 0
//                     ? formatMessageDate(messages[index - 1].created_at)
//                     : null;

//                 const showDateSeparator = currentDate !== previousDate;

//                 return (
//                   <div key={message.id}>
//                     {showDateSeparator && (
//                       <div className="uc-date">
//                         <span>{currentDate}</span>
//                       </div>
//                     )}

//                     <MessageBubble message={message} />
//                   </div>
//                 );
//               })}

//               <div ref={messagesEndRef} />
//             </div>
//           )}
//         </div>

//         {/* Error message */}
//         {error && (
//           <div role="alert" className="uc-error">
//             <p>{error}</p>

//             <button type="button" onClick={() => dispatch(clearChatError())}>
//               Dismiss
//             </button>
//           </div>
//         )}

//         {/* Closed banner */}
//         {conversation?.status === "closed" && (
//           <div className="uc-closed">
//             <strong>This conversation is closed.</strong>
//             <span>
//               You can view your previous messages, but cannot send new ones.
//               Please contact support if you need further assistance.
//             </span>
//           </div>
//         )}

//         <MessageComposer
//           onSend={handleSend}
//           sending={sendingMessage}
//           disabled={initialLoading || conversation?.status === "closed"}
//         />
//       </div>
//     </section>
//   );
// }









// // src/features/user/pages/UserChat.tsx
// // Retro window UI. Chat logic (WebSocket, polling, pagination, read receipts)
// // is unchanged. New: close / minimize with animation, Escape to close,
// // markup for the window + title bar. The wheel / scroll-dimension debug logs
// // were removed.

// import {
//   USER_CHAT_WS_URL,
//   setUserChatSocket,
// } from "../../../services/websocket";

// import {
//   receiveUserChatMessage,
//   markUserMessagesSeen,
// } from "../../chat/chatSlice";

// import {
//   useCallback,
//   useEffect,
//   useLayoutEffect,
//   useRef,
//   useState,
// } from "react";
// import { useNavigate } from "react-router-dom";
// import MessageBubble from "../../chat/components/MessageBubble";
// import MessageComposer from "../../chat/components/MessageComposer";

// import {
//   loadUserConversation,
//   loadUserMessages,
//   sendUserChatMessage,
//   markUserChatMessagesRead,
//   loadUserMessageReadStatuses,
// } from "../../chat/chatThunks";
// import {
//   clearChatError,
//   clearUserChat,
// } from "../../chat/chatSlice";

// import {
//   useAppDispatch,
//   useAppSelector,
// } from "../../../store/store";

// import "./UserChat.css";

// const BOOKINGS_PATH = "/book-my-time/bookings";

// function getDateKey(value: Date) {
//   const parts = new Intl.DateTimeFormat("en-CA", {
//     timeZone: "Asia/Kolkata",
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit",
//   }).formatToParts(value);

//   const year = parts.find((part) => part.type === "year")!.value;
//   const month = parts.find((part) => part.type === "month")!.value;
//   const day = parts.find((part) => part.type === "day")!.value;

//   return `${year}-${month}-${day}`;
// }

// function formatMessageDate(value: string) {
//   const messageDate = new Date(value);
//   const today = new Date();

//   const yesterday = new Date();
//   yesterday.setDate(yesterday.getDate() - 1);

//   const messageKey = getDateKey(messageDate);

//   if (messageKey === getDateKey(today)) {
//     return "Today";
//   }

//   if (messageKey === getDateKey(yesterday)) {
//     return "Yesterday";
//   }

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     timeZone: "Asia/Kolkata",
//   }).format(messageDate);
// }

// // ---------- Day / night theme ----------
// type ChatTheme = "light" | "dark";

// const CHAT_THEME_KEY = "chat-theme";

// function getInitialTheme(): ChatTheme {
//   try {
//     const saved = localStorage.getItem(CHAT_THEME_KEY);
//     if (saved === "light" || saved === "dark") return saved;
//   } catch {
//     // Storage can be unavailable (private mode); fall through to the default.
//   }

//   return window.matchMedia?.("(prefers-color-scheme: dark)").matches
//     ? "dark"
//     : "light";
// }

// function SunIcon() {
//   return (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2.4"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       aria-hidden="true"
//     >
//       <circle cx="12" cy="12" r="4" />
//       <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
//     </svg>
//   );
// }

// function MoonIcon() {
//   return (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       fill="currentColor"
//       aria-hidden="true"
//     >
//       <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
//     </svg>
//   );
// }

// type ClosingMode = "closing" | "minimizing" | null;

// export default function UserChat() {
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();
//   const [adminOnline, setAdminOnline] = useState<boolean | null>(null);
//   const [theme, setTheme] = useState<ChatTheme>(getInitialTheme);
//   const [closingMode, setClosingMode] = useState<ClosingMode>(null);

//   // Remember the visitor's day/night choice.
//   useEffect(() => {
//     try {
//       localStorage.setItem(CHAT_THEME_KEY, theme);
//     } catch {
//       // Ignore storage errors.
//     }
//   }, [theme]);

//   // ---------- Close / minimize ----------
//   const goToBookings = useCallback(() => {
//     navigate(BOOKINGS_PATH);
//   }, [navigate]);

//   const startClose = useCallback(
//     (mode: Exclude<ClosingMode, null>) => {
//       if (closingMode) return;

//       const reduceMotion = window.matchMedia?.(
//         "(prefers-reduced-motion: reduce)"
//       ).matches;

//       if (reduceMotion) {
//         goToBookings();
//         return;
//       }

//       setClosingMode(mode);
//     },
//     [closingMode, goToBookings]
//   );

//   // Navigate when the closing animation finishes.
//   const handleWindowAnimationEnd = useCallback(
//     (event: React.AnimationEvent<HTMLDivElement>) => {
//       if (event.target !== event.currentTarget) return;
//       if (closingMode) goToBookings();
//     },
//     [closingMode, goToBookings]
//   );

//   // Safety net in case animationend never fires.
//   useEffect(() => {
//     if (!closingMode) return;
//     const id = setTimeout(goToBookings, 700);
//     return () => clearTimeout(id);
//   }, [closingMode, goToBookings]);

//   // Escape closes the chat.
//   useEffect(() => {
//     const onKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "Escape") startClose("closing");
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [startClose]);

//   const {
//     conversation,
//     messages,
//     conversationLoading,
//     messagesLoading,
//     loadingOlderMessages,
//     hasMore,
//     sendingMessage,
//     error,
//   } = useAppSelector((state) => state.chat);

//   const messagesContainerRef = useRef<HTMLDivElement>(null);
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const previousMessageCountRef = useRef(0);
//   const lastMessageIdRef = useRef<number | null>(null);
//   const messageIdsRef = useRef<number[]>([]);
//   // Older-message pagination
//   const loadingOlderRef = useRef(false);
//   const previousScrollHeightRef = useRef<number | null>(null);

//   const previousFirstMessageIdRef = useRef<number | null>(null);

//   const handleMessagesScroll = useCallback(async () => {
//     const container = messagesContainerRef.current;

//     if (
//       !container ||
//       !hasMore ||
//       messages.length === 0 ||
//       loadingOlderRef.current ||
//       loadingOlderMessages
//     ) {
//       return;
//     }

//     if (container.scrollTop > 100) {
//       return;
//     }

//     const firstMessageId = messages[0].id;

//     loadingOlderRef.current = true;
//     previousScrollHeightRef.current = container.scrollHeight;

//     try {
//       await dispatch(
//         loadUserMessages({
//           before_id: firstMessageId,
//           limit: 30,
//         })
//       ).unwrap();

//       // Scroll restoration happens in useLayoutEffect.
//     } catch {
//       previousScrollHeightRef.current = null;
//       loadingOlderRef.current = false;
//     }
//   }, [
//     dispatch,
//     hasMore,
//     messages,
//     loadingOlderMessages,
//   ]);

//   // ----------------- scrolling effect -----------------
//   useLayoutEffect(() => {
//     const container = messagesContainerRef.current;
//     const previousHeight = previousScrollHeightRef.current;

//     if (!container || previousHeight === null) {
//       return;
//     }

//     const newHeight = container.scrollHeight;
//     const heightDifference = newHeight - previousHeight;

//     // Keep the same messages visible after older messages are prepended.
//     container.scrollTop += heightDifference;

//     // Reset pagination tracking.
//     previousScrollHeightRef.current = null;
//     loadingOlderRef.current = false;
//   }, [messages]);

//   // Keep track of the latest message ID.
//   useEffect(() => {
//     lastMessageIdRef.current =
//       messages.length > 0
//         ? messages[messages.length - 1].id
//         : null;
//   }, [messages]);

//   useEffect(() => {
//     messageIdsRef.current = messages.map(
//       (message) => message.id
//     );
//   }, [messages]);

//   useEffect(() => {
//     let socket: WebSocket | null = null;

//     let heartbeatInterval: ReturnType<typeof setInterval> | undefined;
//     let reconnectTimeout: ReturnType<typeof setTimeout> | undefined;
//     let pongTimeout: ReturnType<typeof setTimeout> | undefined;

//     let reconnectAttempts = 0;
//     let shouldReconnect = true;

//     const clearSocketTimers = () => {
//       if (heartbeatInterval) {
//         clearInterval(heartbeatInterval);
//         heartbeatInterval = undefined;
//       }

//       if (pongTimeout) {
//         clearTimeout(pongTimeout);
//         pongTimeout = undefined;
//       }
//     };

//     const connect = () => {
//       if (!shouldReconnect) return;

//       socket = new WebSocket(USER_CHAT_WS_URL);
//       setUserChatSocket(socket);
//       socket.onopen = () => {
//         console.log("User chat WebSocket connected");

//         reconnectAttempts = 0;

//         heartbeatInterval = setInterval(() => {
//           if (socket?.readyState !== WebSocket.OPEN) return;

//           socket.send(
//             JSON.stringify({
//               event: "ping",
//               data: {},
//             })
//           );

//           // Expect a pong within 10 seconds.
//           if (pongTimeout) {
//             clearTimeout(pongTimeout);
//           }

//           pongTimeout = setTimeout(() => {
//             console.warn("WebSocket heartbeat timeout");
//             socket?.close();
//           }, 10000);
//         }, 25000);
//       };

//       socket.onmessage = (event) => {
//         try {
//           const payload = JSON.parse(event.data);
//           // Initial admin availability snapshot
//           if (payload.event === "presence:snapshot") {
//             if (typeof payload.data.admins_online === "boolean") {
//               setAdminOnline(payload.data.admins_online);
//             }

//             return;
//           }

//           // Admin came online
//           if (
//             payload.event === "presence:online" &&
//             payload.data.entity === "admin"
//           ) {
//             setAdminOnline(true);
//             return;
//           }

//           // Admin went offline
//           if (
//             payload.event === "presence:offline" &&
//             payload.data.entity === "admin"
//           ) {
//             setAdminOnline(false);
//             return;
//           }
//           if (payload.event === "connection:ready") {
//             console.log("User chat WebSocket authenticated");
//             return;
//           }

//           if (
//             payload.event === "message:read" &&
//             payload.data.reader_type === "admin"
//           ) {
//             dispatch(
//               markUserMessagesSeen(payload.data.conversation_id)
//             );

//             return;
//           }
//           if (payload.event === "message:created") {
//             dispatch(receiveUserChatMessage(payload.data));

//             if (payload.data.sender_type === "admin") {
//               dispatch(markUserChatMessagesRead());
//             }

//             return;
//           }

//           if (payload.event === "pong") {
//             if (pongTimeout) {
//               clearTimeout(pongTimeout);
//               pongTimeout = undefined;
//             }

//             return;
//           }
//         } catch (error) {
//           console.error("Invalid WebSocket message:", error);
//         }
//       };

//       socket.onerror = (error) => {
//         console.error("User chat WebSocket error:", error);
//       };

//       socket.onclose = (event) => {
//         setAdminOnline(null);
//         console.log(
//           "User chat WebSocket disconnected:",
//           event.code,
//           event.reason
//         );

//         clearSocketTimers();

//         // Authentication or origin errors need fixing, not repeated retries.
//         if (
//           !shouldReconnect ||
//           event.code === 4401 ||
//           event.code === 1008 ||
//           (event.code === 1000 && event.reason === "User logged out")
//         ) {
//           return;
//         }
//         const delay = Math.min(
//           1000 * 2 ** reconnectAttempts,
//           30000
//         );

//         reconnectAttempts++;

//         console.log(`Reconnecting WebSocket in ${delay / 1000} seconds...`);

//         reconnectTimeout = setTimeout(() => {
//           connect();
//         }, delay);
//       };
//     };

//     connect();

//     return () => {
//       shouldReconnect = false;

//       clearSocketTimers();

//       if (reconnectTimeout) {
//         clearTimeout(reconnectTimeout);
//       }

//       socket?.close();
//     };
//   }, [dispatch]);

//   useEffect(() => {
//     let active = true;
//     let pollId: ReturnType<typeof setInterval> | undefined;

//     async function initializeChat() {
//       try {
//         await dispatch(loadUserConversation()).unwrap();

//         if (!active) return;

//         const response = await dispatch(
//           loadUserMessages({ limit: 30 })
//         ).unwrap();

//         if (!active) return;

//         if (
//           response.messages.some(
//             (message) =>
//               message.sender_type === "admin" &&
//               message.read_at === null
//           )
//         ) {
//           dispatch(markUserChatMessagesRead());
//         }

//         pollId = setInterval(async () => {
//           try {
//             // Refresh conversation status.
//             await dispatch(loadUserConversation()).unwrap();

//             // Fetch only new messages.
//             const lastId = lastMessageIdRef.current;

//             const result = await dispatch(
//               loadUserMessages(
//                 lastId
//                   ? { after_id: lastId, limit: 30 }
//                   : { limit: 30 }
//               )
//             ).unwrap();

//             // Mark new admin messages as read.
//             if (
//               result.messages.some(
//                 (message) =>
//                   message.sender_type === "admin" &&
//                   message.read_at === null
//               )
//             ) {
//               dispatch(markUserChatMessagesRead());
//             }

//             // Synchronize read receipts for all currently loaded messages.
//             const messageIds = messageIdsRef.current;

//             if (messageIds.length > 0) {
//               await dispatch(
//                 loadUserMessageReadStatuses(messageIds)
//               );
//             }
//           } catch {
//             // Existing Redux error handling handles request failures.
//           }
//         }, 5000);
//       } catch {
//         // Errors are stored in the Redux chat state.
//       }
//     }

//     initializeChat();

//     return () => {
//       active = false;

//       if (pollId) {
//         clearInterval(pollId);
//       }

//       dispatch(clearUserChat());
//     };
//   }, [dispatch]);

//   useLayoutEffect(() => {
//     const container = messagesContainerRef.current;

//     if (!container) return;

//     const currentFirstMessageId = messages[0]?.id ?? null;
//     const previousFirstMessageId = previousFirstMessageIdRef.current;

//     const olderMessagesPrepended =
//       previousFirstMessageId !== null &&
//       currentFirstMessageId !== null &&
//       currentFirstMessageId !== previousFirstMessageId;

//     const previousCount = previousMessageCountRef.current;
//     const hasNewMessages = messages.length > previousCount;

//     // Update tracking refs.
//     previousFirstMessageIdRef.current = currentFirstMessageId;
//     previousMessageCountRef.current = messages.length;

//     // Don't jump when older messages are prepended.
//     if (olderMessagesPrepended) return;

//     // Always show the latest message when a new message arrives.
//     if (hasNewMessages) {
//       container.scrollTo({
//         top: container.scrollHeight,
//         behavior: "smooth",
//       });
//     }
//   }, [messages]);

//   // Send a message.
//   const handleSend = useCallback(
//     async (content: string) => {
//       await dispatch(
//         sendUserChatMessage({ content })
//       ).unwrap();
//     },
//     [dispatch]
//   );

//   const initialLoading =
//     conversationLoading ||
//     (messagesLoading && messages.length === 0);

//   return (
//     <section className="uc" data-theme={theme}>
//       <div
//         className={`uc-window${closingMode ? ` is-${closingMode}` : ""}`}
//         role="region"
//         aria-label="Chat with Pritam"
//         onAnimationEnd={handleWindowAnimationEnd}
//       >
//         {/* Title bar: close / minimize + theme switch */}
//         <div className="uc-titlebar">
//           <div className="uc-dots">
//             <button
//               type="button"
//               className="uc-dot uc-dot--close"
//               aria-label="Close chat and go to bookings"
//               title="Close"
//               onClick={() => startClose("closing")}
//             />
//             <button
//               type="button"
//               className="uc-dot uc-dot--min"
//               aria-label="Minimize chat and go to bookings"
//               title="Minimize"
//               onClick={() => startClose("minimizing")}
//             />
//           </div>

//           <span className="uc-titlebar__label">Messages</span>

//           <button
//             type="button"
//             role="switch"
//             aria-checked={theme === "dark"}
//             aria-label={
//               theme === "dark"
//                 ? "Switch to day mode"
//                 : "Switch to night mode"
//             }
//             title={theme === "dark" ? "Day mode" : "Night mode"}
//             className="uc-theme-toggle"
//             onClick={() =>
//               setTheme((current) =>
//                 current === "dark" ? "light" : "dark"
//               )
//             }
//           >
//             <span className="uc-theme-toggle__thumb">
//               {theme === "dark" ? <MoonIcon /> : <SunIcon />}
//             </span>
//           </button>
//         </div>

//         {/* Header */}
//         <header className="uc-header">
//           <div className="uc-avatar" aria-hidden="true">
//             P
//           </div>

//           <div className="uc-header-text">
//             <h1 className="uc-title">Chat with Pritam</h1>

//             <p className="uc-subtitle">
//               Ask a question or discuss a custom meeting time.
//             </p>

//             <div className="uc-presence">
//               <span
//                 className={`uc-presence__dot ${
//                   adminOnline === true
//                     ? "is-online"
//                     : adminOnline === false
//                       ? "is-offline"
//                       : "is-checking"
//                 }`}
//               />

//               <span className="uc-presence__text">
//                 {adminOnline === true
//                   ? "Admin is online"
//                   : adminOnline === false
//                     ? "Admin is currently offline"
//                     : "Checking admin availability..."}
//               </span>
//             </div>
//           </div>

//           <div className="uc-header-actions">
//             {conversation && (
//               <span
//                 className={`uc-status ${
//                   conversation.status === "open"
//                     ? "uc-status--open"
//                     : "uc-status--closed"
//                 }`}
//               >
//                 {conversation.status === "open" ? "Open" : "Closed"}
//               </span>
//             )}
//           </div>
//         </header>

//         {/* Messages (scroll container) */}
//         <div
//           ref={messagesContainerRef}
//           onScroll={handleMessagesScroll}
//           data-lenis-prevent
//           className="uc-messages"
//         >
//           {initialLoading ? (
//             <div className="uc-state">
//               <div className="uc-spinner" aria-hidden="true" />
//               <p>Loading conversation...</p>
//             </div>
//           ) : messages.length === 0 ? (
//             <div className="uc-state">
//               <div className="uc-state-icon" aria-hidden="true">
//                 <svg
//                   width="28"
//                   height="28"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 >
//                   <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
//                 </svg>
//               </div>

//               <h2>
//                 {conversation?.status === "closed"
//                   ? "Conversation closed"
//                   : "Start a conversation"}
//               </h2>

//               <p>
//                 {conversation?.status === "closed"
//                   ? "This conversation has been closed. You can view your previous messages."
//                   : "Send your first message. You can ask questions or discuss your appointment."}
//               </p>
//             </div>
//           ) : (
//             <div className="uc-thread">
//               {messages.map((message, index) => {
//                 const currentDate = formatMessageDate(message.created_at);

//                 const previousDate =
//                   index > 0
//                     ? formatMessageDate(messages[index - 1].created_at)
//                     : null;

//                 const showDateSeparator = currentDate !== previousDate;

//                 return (
//                   <div key={message.id}>
//                     {showDateSeparator && (
//                       <div className="uc-date">
//                         <span>{currentDate}</span>
//                       </div>
//                     )}

//                     <MessageBubble message={message} />
//                   </div>
//                 );
//               })}

//               <div ref={messagesEndRef} />
//             </div>
//           )}
//         </div>

//         {/* Error message */}
//         {error && (
//           <div role="alert" className="uc-error">
//             <p>{error}</p>

//             <button type="button" onClick={() => dispatch(clearChatError())}>
//               Dismiss
//             </button>
//           </div>
//         )}

//         {/* Closed banner */}
//         {conversation?.status === "closed" && (
//           <div className="uc-closed">
//             <strong>This conversation is closed.</strong>
//             <span>
//               You can view your previous messages, but cannot send new ones.
//               Please contact support if you need further assistance.
//             </span>
//           </div>
//         )}

//         <MessageComposer
//           onSend={handleSend}
//           sending={sendingMessage}
//           disabled={initialLoading || conversation?.status === "closed"}
//         />
//       </div>
//     </section>
//   );
// }







// src/features/user/pages/UserChat.tsx
// Retro window UI. Chat logic (WebSocket, polling, pagination, read receipts)
// is unchanged. New: close / minimize with animation, Escape to close,
// markup for the window + title bar. The wheel / scroll-dimension debug logs
// were removed.

import {
  USER_CHAT_WS_URL,
  setUserChatSocket,
} from "../../../services/websocket";

import {
  receiveUserChatMessage,
  markUserMessagesSeen,
} from "../../chat/chatSlice";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import MessageBubble from "../../chat/components/MessageBubble";
import MessageComposer from "../../chat/components/MessageComposer";

import {
  loadUserConversation,
  loadUserMessages,
  sendUserChatMessage,
  markUserChatMessagesRead,
  loadUserMessageReadStatuses,
} from "../../chat/chatThunks";
import {
  clearChatError,
  clearUserChat,
} from "../../chat/chatSlice";

import {
  useAppDispatch,
  useAppSelector,
} from "../../../store/store";

import pritamAvatar from "./PRITAM.png";
import "./UserChat.css";

const BOOKINGS_PATH = "/book-my-time/bookings";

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

// ---------- Day / night theme ----------
type ChatTheme = "light" | "dark";

const CHAT_THEME_KEY = "chat-theme";

function getInitialTheme(): ChatTheme {
  try {
    const saved = localStorage.getItem(CHAT_THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage can be unavailable (private mode); fall through to the default.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function SunIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

type ClosingMode = "closing" | "minimizing" | null;

export default function UserChat() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [adminOnline, setAdminOnline] = useState<boolean | null>(null);
  const [theme, setTheme] = useState<ChatTheme>(getInitialTheme);
  const [closingMode, setClosingMode] = useState<ClosingMode>(null);

  // Remember the visitor's day/night choice.
  useEffect(() => {
    try {
      localStorage.setItem(CHAT_THEME_KEY, theme);
    } catch {
      // Ignore storage errors.
    }
  }, [theme]);

  // ---------- Close / minimize ----------
  const goToBookings = useCallback(() => {
    navigate(BOOKINGS_PATH);
  }, [navigate]);

  const startClose = useCallback(
    (mode: Exclude<ClosingMode, null>) => {
      if (closingMode) return;

      const reduceMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        goToBookings();
        return;
      }

      setClosingMode(mode);
    },
    [closingMode, goToBookings]
  );

  // Navigate when the closing animation finishes.
  const handleWindowAnimationEnd = useCallback(
    (event: React.AnimationEvent<HTMLDivElement>) => {
      if (event.target !== event.currentTarget) return;
      if (closingMode) goToBookings();
    },
    [closingMode, goToBookings]
  );

  // Safety net in case animationend never fires.
  useEffect(() => {
    if (!closingMode) return;
    const id = setTimeout(goToBookings, 700);
    return () => clearTimeout(id);
  }, [closingMode, goToBookings]);

  // Escape closes the chat.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") startClose("closing");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [startClose]);

  const {
    conversation,
    messages,
    conversationLoading,
    messagesLoading,
    loadingOlderMessages,
    hasMore,
    sendingMessage,
    error,
  } = useAppSelector((state) => state.chat);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const previousMessageCountRef = useRef(0);
  const lastMessageIdRef = useRef<number | null>(null);
  const messageIdsRef = useRef<number[]>([]);
  // Older-message pagination
  const loadingOlderRef = useRef(false);
  const previousScrollHeightRef = useRef<number | null>(null);

  const previousFirstMessageIdRef = useRef<number | null>(null);

  const handleMessagesScroll = useCallback(async () => {
    const container = messagesContainerRef.current;

    if (
      !container ||
      !hasMore ||
      messages.length === 0 ||
      loadingOlderRef.current ||
      loadingOlderMessages
    ) {
      return;
    }

    if (container.scrollTop > 100) {
      return;
    }

    const firstMessageId = messages[0].id;

    loadingOlderRef.current = true;
    previousScrollHeightRef.current = container.scrollHeight;

    try {
      await dispatch(
        loadUserMessages({
          before_id: firstMessageId,
          limit: 30,
        })
      ).unwrap();

      // Scroll restoration happens in useLayoutEffect.
    } catch {
      previousScrollHeightRef.current = null;
      loadingOlderRef.current = false;
    }
  }, [
    dispatch,
    hasMore,
    messages,
    loadingOlderMessages,
  ]);

  // ----------------- scrolling effect -----------------
  useLayoutEffect(() => {
    const container = messagesContainerRef.current;
    const previousHeight = previousScrollHeightRef.current;

    if (!container || previousHeight === null) {
      return;
    }

    const newHeight = container.scrollHeight;
    const heightDifference = newHeight - previousHeight;

    // Keep the same messages visible after older messages are prepended.
    container.scrollTop += heightDifference;

    // Reset pagination tracking.
    previousScrollHeightRef.current = null;
    loadingOlderRef.current = false;
  }, [messages]);

  // Keep track of the latest message ID.
  useEffect(() => {
    lastMessageIdRef.current =
      messages.length > 0
        ? messages[messages.length - 1].id
        : null;
  }, [messages]);

  useEffect(() => {
    messageIdsRef.current = messages.map(
      (message) => message.id
    );
  }, [messages]);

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

      socket = new WebSocket(USER_CHAT_WS_URL);
      setUserChatSocket(socket);
      socket.onopen = () => {
        console.log("User chat WebSocket connected");

        reconnectAttempts = 0;

        heartbeatInterval = setInterval(() => {
          if (socket?.readyState !== WebSocket.OPEN) return;

          socket.send(
            JSON.stringify({
              event: "ping",
              data: {},
            })
          );

          // Expect a pong within 10 seconds.
          if (pongTimeout) {
            clearTimeout(pongTimeout);
          }

          pongTimeout = setTimeout(() => {
            console.warn("WebSocket heartbeat timeout");
            socket?.close();
          }, 10000);
        }, 25000);
      };

      socket.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          // Initial admin availability snapshot
          if (payload.event === "presence:snapshot") {
            if (typeof payload.data.admins_online === "boolean") {
              setAdminOnline(payload.data.admins_online);
            }

            return;
          }

          // Admin came online
          if (
            payload.event === "presence:online" &&
            payload.data.entity === "admin"
          ) {
            setAdminOnline(true);
            return;
          }

          // Admin went offline
          if (
            payload.event === "presence:offline" &&
            payload.data.entity === "admin"
          ) {
            setAdminOnline(false);
            return;
          }
          if (payload.event === "connection:ready") {
            console.log("User chat WebSocket authenticated");
            return;
          }

          if (
            payload.event === "message:read" &&
            payload.data.reader_type === "admin"
          ) {
            dispatch(
              markUserMessagesSeen(payload.data.conversation_id)
            );

            return;
          }
          if (payload.event === "message:created") {
            dispatch(receiveUserChatMessage(payload.data));

            if (payload.data.sender_type === "admin") {
              dispatch(markUserChatMessagesRead());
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
          console.error("Invalid WebSocket message:", error);
        }
      };

      socket.onerror = (error) => {
        console.error("User chat WebSocket error:", error);
      };

      socket.onclose = (event) => {
        setAdminOnline(null);
        console.log(
          "User chat WebSocket disconnected:",
          event.code,
          event.reason
        );

        clearSocketTimers();

        // Authentication or origin errors need fixing, not repeated retries.
        if (
          !shouldReconnect ||
          event.code === 4401 ||
          event.code === 1008 ||
          (event.code === 1000 && event.reason === "User logged out")
        ) {
          return;
        }
        const delay = Math.min(
          1000 * 2 ** reconnectAttempts,
          30000
        );

        reconnectAttempts++;

        console.log(`Reconnecting WebSocket in ${delay / 1000} seconds...`);

        reconnectTimeout = setTimeout(() => {
          connect();
        }, delay);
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
    let active = true;
    let pollId: ReturnType<typeof setInterval> | undefined;

    async function initializeChat() {
      try {
        await dispatch(loadUserConversation()).unwrap();

        if (!active) return;

        const response = await dispatch(
          loadUserMessages({ limit: 30 })
        ).unwrap();

        if (!active) return;

        if (
          response.messages.some(
            (message) =>
              message.sender_type === "admin" &&
              message.read_at === null
          )
        ) {
          dispatch(markUserChatMessagesRead());
        }

        pollId = setInterval(async () => {
          try {
            // Refresh conversation status.
            await dispatch(loadUserConversation()).unwrap();

            // Fetch only new messages.
            const lastId = lastMessageIdRef.current;

            const result = await dispatch(
              loadUserMessages(
                lastId
                  ? { after_id: lastId, limit: 30 }
                  : { limit: 30 }
              )
            ).unwrap();

            // Mark new admin messages as read.
            if (
              result.messages.some(
                (message) =>
                  message.sender_type === "admin" &&
                  message.read_at === null
              )
            ) {
              dispatch(markUserChatMessagesRead());
            }

            // Synchronize read receipts for all currently loaded messages.
            const messageIds = messageIdsRef.current;

            if (messageIds.length > 0) {
              await dispatch(
                loadUserMessageReadStatuses(messageIds)
              );
            }
          } catch {
            // Existing Redux error handling handles request failures.
          }
        }, 5000);
      } catch {
        // Errors are stored in the Redux chat state.
      }
    }

    initializeChat();

    return () => {
      active = false;

      if (pollId) {
        clearInterval(pollId);
      }

      dispatch(clearUserChat());
    };
  }, [dispatch]);

  useLayoutEffect(() => {
    const container = messagesContainerRef.current;

    if (!container) return;

    const currentFirstMessageId = messages[0]?.id ?? null;
    const previousFirstMessageId = previousFirstMessageIdRef.current;

    const olderMessagesPrepended =
      previousFirstMessageId !== null &&
      currentFirstMessageId !== null &&
      currentFirstMessageId !== previousFirstMessageId;

    const previousCount = previousMessageCountRef.current;
    const hasNewMessages = messages.length > previousCount;

    // Update tracking refs.
    previousFirstMessageIdRef.current = currentFirstMessageId;
    previousMessageCountRef.current = messages.length;

    // Don't jump when older messages are prepended.
    if (olderMessagesPrepended) return;

    // Always show the latest message when a new message arrives.
    if (hasNewMessages) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  // Send a message.
  const handleSend = useCallback(
    async (content: string) => {
      await dispatch(
        sendUserChatMessage({ content })
      ).unwrap();
    },
    [dispatch]
  );

  const initialLoading =
    conversationLoading ||
    (messagesLoading && messages.length === 0);

  return (
    <section className="uc" data-theme={theme}>
      <div
        className={`uc-window${closingMode ? ` is-${closingMode}` : ""}`}
        role="region"
        aria-label="Chat with Pritam"
        onAnimationEnd={handleWindowAnimationEnd}
      >
        {/* Title bar: close / minimize + theme switch */}
        <div className="uc-titlebar">
          <div className="uc-dots">
            <button
              type="button"
              className="uc-dot uc-dot--close"
              aria-label="Close chat and go to bookings"
              title="Close"
              onClick={() => startClose("closing")}
            />
            <button
              type="button"
              className="uc-dot uc-dot--min"
              aria-label="Minimize chat and go to bookings"
              title="Minimize"
              onClick={() => startClose("minimizing")}
            />
          </div>

          <span className="uc-titlebar__label">Messages</span>

          <button
            type="button"
            role="switch"
            aria-checked={theme === "dark"}
            aria-label={
              theme === "dark"
                ? "Switch to day mode"
                : "Switch to night mode"
            }
            title={theme === "dark" ? "Day mode" : "Night mode"}
            className="uc-theme-toggle"
            onClick={() =>
              setTheme((current) =>
                current === "dark" ? "light" : "dark"
              )
            }
          >
            <span className="uc-theme-toggle__thumb">
              {theme === "dark" ? <MoonIcon /> : <SunIcon />}
            </span>
          </button>
        </div>

        {/* Header */}
        <header className="uc-header">
          <div className="uc-avatar">
            <img src={pritamAvatar} alt="Pritam" width={44} height={44} />
          </div>

          <div className="uc-header-text">
            <h1 className="uc-title">Pritam</h1>

            <p className="uc-subtitle">
              Ask a question or discuss a custom meeting time.
            </p>

            <div className="uc-presence">
              <span
                className={`uc-presence__dot ${
                  adminOnline === true
                    ? "is-online"
                    : adminOnline === false
                      ? "is-offline"
                      : "is-checking"
                }`}
              />

              <span className="uc-presence__text">
                {adminOnline === true
                  ? "online"
                  : adminOnline === false
                    ? "offline"
                    : "Checking admin availability..."}
              </span>
            </div>
          </div>

          <div className="uc-header-actions">
            {conversation && (
              <span
                className={`uc-status ${
                  conversation.status === "open"
                    ? "uc-status--open"
                    : "uc-status--closed"
                }`}
              >
                {conversation.status === "open" ? "Open" : "Closed"}
              </span>
            )}
          </div>
        </header>

        {/* Messages (scroll container) */}
        <div
          ref={messagesContainerRef}
          onScroll={handleMessagesScroll}
          data-lenis-prevent
          className="uc-messages"
        >
          {initialLoading ? (
            <div className="uc-state">
              <div className="uc-spinner" aria-hidden="true" />
              <p>Loading conversation...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="uc-state">
              <div className="uc-state-icon" aria-hidden="true">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>

              <h2>
                {conversation?.status === "closed"
                  ? "Conversation closed"
                  : "Start a conversation"}
              </h2>

              <p>
                {conversation?.status === "closed"
                  ? "This conversation has been closed. You can view your previous messages."
                  : "Send your first message. You can ask questions or discuss your appointment."}
              </p>
            </div>
          ) : (
            <div className="uc-thread">
              {messages.map((message, index) => {
                const currentDate = formatMessageDate(message.created_at);

                const previousDate =
                  index > 0
                    ? formatMessageDate(messages[index - 1].created_at)
                    : null;

                const showDateSeparator = currentDate !== previousDate;

                return (
                  <div key={message.id}>
                    {showDateSeparator && (
                      <div className="uc-date">
                        <span>{currentDate}</span>
                      </div>
                    )}

                    <MessageBubble message={message} />
                  </div>
                );
              })}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Error message */}
        {error && (
          <div role="alert" className="uc-error">
            <p>{error}</p>

            <button type="button" onClick={() => dispatch(clearChatError())}>
              Dismiss
            </button>
          </div>
        )}

        {/* Closed banner */}
        {conversation?.status === "closed" && (
          <div className="uc-closed">
            <strong>This conversation is closed.</strong>
            <span>
              You can view your previous messages, but cannot send new ones.
              Please contact support if you need further assistance.
            </span>
          </div>
        )}

        <MessageComposer
          onSend={handleSend}
          sending={sendingMessage}
          disabled={initialLoading || conversation?.status === "closed"}
        />
      </div>
    </section>
  );
}