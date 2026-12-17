
// import type { ChatMessage } from "../chatTypes";

// interface MessageBubbleProps {
//   message: ChatMessage;
// }

// function formatMessageTime(value: string) {
//   return new Intl.DateTimeFormat("en-IN", {
//     hour: "numeric",
//     minute: "2-digit",
//     hour12: true,
//     timeZone: "Asia/Kolkata",
//   }).format(new Date(value));
// }

// export default function MessageBubble({
//   message,
// }: MessageBubbleProps) {
//   const isOwnMessage = message.sender_type === "user";

//   return (
//     <div
//       className={`flex w-full ${
//         isOwnMessage ? "justify-end" : "justify-start"
//       }`}
//     >
//       <div
//         className={`max-w-[82%] rounded-2xl px-4 py-3 sm:max-w-[70%] ${
//           isOwnMessage
//             ? "rounded-br-sm bg-neutral-900 text-white"
//             : "rounded-bl-sm border border-neutral-200 bg-white text-neutral-900"
//         }`}
//       >
//         <p className="whitespace-pre-wrap break-words text-sm leading-6">
//           {message.content}
//         </p>

//         <div
//           className={`mt-1.5 flex items-center justify-end gap-2 text-[10px] ${
//             isOwnMessage ? "text-neutral-400" : "text-neutral-400"
//           }`}
//         >
//           <span>{formatMessageTime(message.created_at)}</span>
// {/* 
//           {isOwnMessage && message.read_at && (
//             <span>Seen</span>
//           )} */}
//           {isOwnMessage && (
//   <span
//     className={`font-semibold tracking-[-3px] ${
//       message.read_at
//         ? "text-sky-400"
//         : "text-neutral-400"
//     }`}
//     title={message.read_at ? "Seen" : "Sent"}
//   >
//     ✓✓
//   </span>
// )}
//         </div>
//       </div>
//     </div>
//   );
// }








// src/features/chat/components/MessageBubble.tsx
// Design pass only: the logic (own-message check, time format, read tick) is unchanged.
import "../../user/pages/UserChat.css";
import type { ChatMessage } from "../chatTypes";

interface MessageBubbleProps {
  message: ChatMessage;
}

function formatMessageTime(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
}

export default function MessageBubble({
  message,
}: MessageBubbleProps) {
  const isOwnMessage = message.sender_type === "user";

  return (
    <div
      className={`uc-row ${
        isOwnMessage ? "uc-row--user" : "uc-row--admin"
      }`}
    >
      <div
        className={`uc-bubble ${
          isOwnMessage ? "uc-bubble--user" : "uc-bubble--admin"
        }`}
      >
        <p className="uc-bubble__text">{message.content}</p>

        <div className="uc-bubble__meta">
          <span className="uc-bubble__time">
            {formatMessageTime(message.created_at)}
          </span>

          {isOwnMessage && (
            <span
              className={`uc-bubble__ticks ${
                message.read_at ? "is-read" : ""
              }`}
              title={message.read_at ? "Seen" : "Sent"}
            >
              ✓✓
            </span>
          )}
        </div>
      </div>
    </div>
  );
}