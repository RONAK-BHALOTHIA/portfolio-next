"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

export default function ChatPage() {
  const [input, setInput] = useState("");

  const { messages, sendMessage, stop, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!input.trim()) return;

    await sendMessage({
      text: input,
    });

    setInput("");
  }

  return (
    <main className="mx-auto flex h-screen max-w-3xl flex-col p-4">
      <h1 className="mb-6 text-3xl font-bold">
        Claude AI Chat
      </h1>

      <div className="mb-4 flex-1 overflow-y-auto rounded-lg border p-4">
        {messages.length === 0 && (
          <p className="text-gray-500">
            Start a conversation...
          </p>
        )}

        {messages.map((message) => (
          <div key={message.id} className="mb-4">
            <p className="font-semibold">
              {message.role === "user" ? "You" : "Claude"}
            </p>

            {message.parts.map((part, index) => {
              if (part.type === "text") {
                return (
                  <p key={index} className="mt-1">
                    {part.text}
                  </p>
                );
              }

              return null;
            })}
          </div>
        ))}

        {status === "streaming" && (
          <p className="text-sm text-gray-500">
            Claude is thinking...
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex gap-2"
      >
        <input
          className="flex-1 rounded border p-3"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        {status === "streaming" ? (
          <button
            type="button"
            onClick={stop}
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Stop
          </button>
        ) : (
          <button
            type="submit"
            className="rounded bg-blue-600 px-4 py-2 text-white"
          >
            Send
          </button>
        )}
      </form>
    </main>
  );
}