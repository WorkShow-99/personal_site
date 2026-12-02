export default function UserChat() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
        Conversation
      </p>

      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        Chat with Pritam
      </h1>

      <p className="mt-3 text-neutral-600">
        Ask a question or discuss a custom meeting time.
      </p>

      <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6">
        <p className="font-medium">Your conversation will appear here.</p>
        <p className="mt-2 text-sm text-neutral-500">
          We'll connect the chat interface to your messaging backend in a later step.
        </p>
      </div>
    </section>
  );
}