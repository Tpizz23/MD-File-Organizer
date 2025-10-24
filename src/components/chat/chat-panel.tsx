"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Send } from "lucide-react";

import { listMessages, sendMessage } from "@/lib/api/chat";
import { ChatMessage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { PrimaryButton } from "@/components/ui/primary-button";

const USER_ID = "demo-user";

export function ChatPanel() {
  const queryClient = useQueryClient();
  const [input, setInput] = useState("");
  const { data: messages = [] } = useQuery({
    queryKey: ["chat-messages"],
    queryFn: () => listMessages(USER_ID)
  });

  const mutation = useMutation({
    mutationFn: (content: string) => sendMessage(USER_ID, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chat-messages"] });
      setInput("");
    }
  });

  const bottomRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    mutation.mutate(input);
  };

  return (
    <div className="flex h-[600px] flex-col">
      <header className="border-b border-slate-200 px-6 pb-4 pt-6">
        <h2 className="text-lg font-semibold text-slate-900">
          DocuPulse Assistant
        </h2>
        <p className="text-xs text-slate-500">
          Ask questions about your documents. Responses are scoped to your data.
        </p>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
        {messages.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
            Try asking “Which licenses are expiring this month?” or “What is my
            NY board certification number?”
          </p>
        ) : (
          messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-200 bg-white/95 px-4 py-4"
      >
        <div className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-inner">
          <Input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about licenses, expirations, or document history…"
            className="border-none focus-visible:ring-0"
          />
          <PrimaryButton type="submit" disabled={mutation.isLoading}>
            <Send className="mr-2 h-3.5 w-3.5" />
            Send
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
}

function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-1 text-sm",
        isUser ? "items-end" : "items-start"
      )}
    >
      <span className="text-xs uppercase tracking-wide text-slate-400">
        {isUser ? "You" : "Assistant"}
      </span>
      <div
        className={cn(
          "max-w-[70%] rounded-2xl px-4 py-3 shadow-sm",
          isUser
            ? "bg-brand-600 text-white"
            : "bg-white text-slate-700 ring-1 ring-slate-200"
        )}
      >
        <p>{message.content}</p>
        {message.documentIds && message.documentIds.length > 0 ? (
          <p className="mt-2 text-xs text-brand-100">
            Context: {message.documentIds.join(", ")}
          </p>
        ) : null}
      </div>
      <span className="text-[10px] text-slate-400">
        {new Date(message.createdAt).toLocaleTimeString()}
      </span>
    </div>
  );
}
