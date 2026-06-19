"use client";

// components/chat/SuggestionChip.tsx
import { useChat } from "@/context/ChatContext";
import { sendMessage } from "@/lib/api";

interface SuggestionChipProps {
  label: string;
}

export default function SuggestionChip({ label }: SuggestionChipProps) {
  const { state, addUserMessage, addNainaMessage, dispatch } = useChat();

  const handleClick = async () => {
    if (state.isTyping) return;

    addUserMessage(label);
    dispatch({ type: "SET_TYPING", payload: true });

    try {
      const history = state.messages
        .filter((m) => m.type === "text" && m.text)
        .slice(-10)
        .map((m) => ({
          role: m.sender === "user" ? ("user" as const) : ("assistant" as const),
          content: m.text ?? "",
        }));

      const response = await sendMessage({
        message: label,
        sessionId: state.sessionId,
        history,
        language: state.detectedLanguage,
      });

      dispatch({ type: "SET_TYPING", payload: false });

      if (response.detectedLanguage) {
        dispatch({ type: "SET_LANGUAGE", payload: response.detectedLanguage });
      }

      addNainaMessage(response.message, {
        type: response.messageType,
        products: response.products,
        orderStatus: response.orderStatus,
        pastOrders: response.pastOrders,
        suggestedChips: response.suggestedChips,
      });
    } catch {
      dispatch({ type: "SET_TYPING", payload: false });
      addNainaMessage("Aiyo, something went wrong! Try again machan 😅");
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={state.isTyping}
      aria-label={`Send suggestion: ${label}`}
      style={{
        height: "34px",
        padding: "0 14px",
        borderRadius: "var(--radius-pill)",
        border: "1px solid var(--color-border-subtle)",
        background: "var(--color-bg-elevated)",
        color: "var(--color-text-primary)",
        fontSize: "13px",
        fontFamily: "var(--font-inter), Inter, sans-serif",
        cursor: state.isTyping ? "not-allowed" : "pointer",
        opacity: state.isTyping ? 0.6 : 1,
        whiteSpace: "nowrap",
        flexShrink: 0,
        transition: "border-color 0.15s, color 0.15s",
      }}
      onMouseEnter={(e) => {
        if (!state.isTyping) {
          e.currentTarget.style.borderColor = "var(--color-brand-primary)";
          e.currentTarget.style.color = "var(--color-brand-primary)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--color-border-subtle)";
        e.currentTarget.style.color = "var(--color-text-primary)";
      }}
    >
      {label}
    </button>
  );
}
