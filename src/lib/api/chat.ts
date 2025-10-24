import { mockChatHistory } from "@/lib/mock-data";
import { ChatMessage } from "@/lib/types";

let chatHistory = [...mockChatHistory];

export async function listMessages(userId: string): Promise<ChatMessage[]> {
  await delay();
  return chatHistory.filter((message) => message.id && userId);
}

export async function sendMessage(
  userId: string,
  content: string
): Promise<ChatMessage[]> {
  await delay();
  const userMessage: ChatMessage = {
    id: crypto.randomUUID(),
    role: "user",
    content,
    createdAt: Date.now()
  };
  chatHistory = [...chatHistory, userMessage];

  const assistantMessage: ChatMessage = {
    id: crypto.randomUUID(),
    role: "assistant",
    content:
      "This is a simulated response. Connect the OpenAI RAG pipeline to generate contextual answers.",
    createdAt: Date.now(),
    documentIds: []
  };

  chatHistory = [...chatHistory, assistantMessage];
  return chatHistory;
}

const delay = (ms = 320) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
