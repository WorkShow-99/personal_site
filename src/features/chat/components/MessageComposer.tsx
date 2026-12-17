
// import { useState, type FormEvent } from "react";
// import { Send } from "lucide-react";

// interface MessageComposerProps {
// //   onSend: (content: string) => void;
// onSend: (content: string) => Promise<void> | void;
//   sending?: boolean;
//   disabled?: boolean;
// }

// export default function MessageComposer({
//   onSend,
//   sending = false,
//   disabled = false,
// }: MessageComposerProps) {
//   const [content, setContent] = useState("");

//   const canSend = content.trim().length > 0 && !sending && !disabled;

// //   function handleSubmit(event: FormEvent<HTMLFormElement>) {
// //     event.preventDefault();

// //     const trimmedContent = content.trim();

// //     if (!trimmedContent || !canSend) return;

// //     onSend(trimmedContent);
// //     setContent("");
// //   }
//     async function handleSubmit(
//     event: FormEvent<HTMLFormElement>
//     ) {
//     event.preventDefault();

//     const trimmedContent = content.trim();

//     if (!trimmedContent || !canSend) return;

//     try {
//         await onSend(trimmedContent);
//         setContent("");
//     } catch {
//         // Keep the message in the input if sending fails.
//     }
//     }


//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="flex items-end gap-3 border-t border-neutral-200 bg-white p-3 sm:p-4"
//     >
//       <textarea
//         value={content}
//         onChange={(event) => setContent(event.target.value)}
//         placeholder="Write a message..."
//         rows={1}
//         maxLength={2000}
//         disabled={disabled || sending}
//         className="max-h-32 min-h-12 flex-1 resize-none rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 disabled:opacity-50"
//       />

//       <button
//         type="submit"
//         disabled={!canSend}
//         aria-label="Send message"
//         className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
//       >
//         <Send size={18} />
//       </button>
//     </form>
//   );
// }




// src/features/chat/components/MessageComposer.tsx
// Design pass only: state, validation and submit behavior are unchanged.
// import { useState, type FormEvent } from "react";
// import { Send } from "lucide-react";

// import "../../user/pages/UserChat.css";

// interface MessageComposerProps {
//   onSend: (content: string) => Promise<void> | void;
//   sending?: boolean;
//   disabled?: boolean;
// }

// export default function MessageComposer({
//   onSend,
//   sending = false,
//   disabled = false,
// }: MessageComposerProps) {
//   const [content, setContent] = useState("");

//   const canSend = content.trim().length > 0 && !sending && !disabled;

//   async function handleSubmit(
//     event: FormEvent<HTMLFormElement>
//   ) {
//     event.preventDefault();

//     const trimmedContent = content.trim();

//     if (!trimmedContent || !canSend) return;

//     try {
//       await onSend(trimmedContent);
//       setContent("");
//     } catch {
//       // Keep the message in the input if sending fails.
//     }
//   }

//   return (
//     <form onSubmit={handleSubmit} className="uc-composer">
//       <textarea
//         value={content}
//         onChange={(event) => setContent(event.target.value)}
//         placeholder="Write a message..."
//         rows={1}
//         maxLength={2000}
//         disabled={disabled || sending}
//         className="uc-composer__input"
//       />

//       <button
//         type="submit"
//         disabled={!canSend}
//         aria-label="Send message"
//         className="uc-composer__send"
//       >
//         <Send size={18} />
//       </button>
//     </form>
//   );
// }














// src/features/chat/components/MessageComposer.tsx
// Enter = send, Shift+Enter = new line. The box grows as you type (up to 140px).
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Send } from "lucide-react";

import "../../user/pages/UserChat.css";

interface MessageComposerProps {
  onSend: (content: string) => Promise<void> | void;
  sending?: boolean;
  disabled?: boolean;
}

const MAX_INPUT_HEIGHT = 140;

export default function MessageComposer({
  onSend,
  sending = false,
  disabled = false,
}: MessageComposerProps) {
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = content.trim().length > 0 && !sending && !disabled;

  // Auto-grow: reset to auto first so the box can also shrink (e.g. after sending).
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(
      textarea.scrollHeight,
      MAX_INPUT_HEIGHT
    )}px`;
  }, [content]);

  async function submitMessage() {
    const trimmedContent = content.trim();

    if (!trimmedContent || !canSend) return;

    try {
      await onSend(trimmedContent);
      setContent("");
    } catch {
      // Keep the message in the input if sending fails.
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends. Shift+Enter inserts a new line.
    // isComposing: don't send while an IME (e.g. Hindi/Japanese keyboard) is confirming a word.
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      void submitMessage();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="uc-composer">
      <textarea
        ref={textareaRef}
        value={content}
        onChange={(event) => setContent(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Write a message..."
        rows={1}
        maxLength={2000}
        // readOnly (not disabled) while sending, so the box keeps keyboard focus
        // and you can keep typing right after a message goes out.
        readOnly={sending}
        disabled={disabled}
        enterKeyHint="send"
        className="uc-composer__input"
      />

      <button
        type="submit"
        disabled={!canSend}
        aria-label="Send message"
        className="uc-composer__send"
      >
        <Send size={18} />
      </button>
    </form>
  );
}