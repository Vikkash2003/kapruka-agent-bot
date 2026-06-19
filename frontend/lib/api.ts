// lib/api.ts

import type {
  Product,
  OrderStatus,
  PastOrder,
  Language,
} from "@/types/state";

export interface ChatRequest {
  message: string;
  sessionId: string;
  history: { role: "user" | "assistant"; content: string }[];
  language?: string;
}

export interface ChatResponse {
  message: string;
  messageType: "text" | "product_results" | "order_status" | "quick_reorder";
  products?: Product[];
  orderStatus?: OrderStatus;
  pastOrders?: PastOrder[];
  detectedLanguage: Language;
  suggestedChips?: string[]; // contextual suggestion chips for this response
}

export async function sendMessage(req: ChatRequest): Promise<ChatResponse> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!res.ok) throw new Error("Chat API error");
  return res.json();
}
