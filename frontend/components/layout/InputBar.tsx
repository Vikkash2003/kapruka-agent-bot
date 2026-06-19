"use client";

// components/layout/InputBar.tsx
import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Mic, Send, X } from "lucide-react";
import { useChat } from "@/context/ChatContext";
import { sendMessage } from "@/lib/api";

export default function InputBar() {
  const { state, addUserMessage, addNainaMessage, dispatch } = useChat();
  const shouldReduceMotion = useReducedMotion();

  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [urlNotice, setUrlNotice] = useState<string | null>(null);
  const urlDismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Detect URL in pasted content
  const handleInput = (value: string) => {
    setInputValue(value);
    if (/amazon\.|ebay\./.test(value)) {
      setUrlNotice(
        "🌍 Amazon link detected — I'll calculate the Sri Lanka price!"
      );
      if (urlDismissTimer.current) clearTimeout(urlDismissTimer.current);
      urlDismissTimer.current = setTimeout(() => setUrlNotice(null), 3000);
    }
  };

  const handleSend = useCallback(async () => {
    const text = inputValue.trim();
    if (!text || state.isTyping) return;

    setInputValue("");
    setUrlNotice(null);

    // Add user message optimistically
    addUserMessage(text);

    // Set typing
    dispatch({ type: "SET_TYPING", payload: true });

    try {
      // Build history from existing messages
      const history = state.messages
        .filter((m) => m.type === "text" && m.text)
        .slice(-10)
        .map((m) => ({
          role: m.sender === "user" ? ("user" as const) : ("assistant" as const),
          content: m.text ?? "",
        }));

      const response = await sendMessage({
        message: text,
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
  }, [
    inputValue,
    state,
    addUserMessage,
    addNainaMessage,
    dispatch,
  ]);

  // Enter key handler
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (urlDismissTimer.current) clearTimeout(urlDismissTimer.current);
    };
  }, []);

  const isEmpty = inputValue.trim().length === 0;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
      }}
    >
      {/* URL Detection Notice */}
      <AnimatePresence>
        {urlNotice && (
          <motion.div
            key="url-notice"
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            style={{
              margin: "0 16px 8px 16px",
              padding: "6px 14px",
              background: "rgba(244, 162, 97, 0.15)",
              border: "1px solid var(--color-brand-secondary)",
              borderRadius: "var(--radius-pill)",
              fontSize: "12px",
              color: "var(--color-brand-secondary)",
              display: "inline-block",
            }}
          >
            {urlNotice}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input bar */}
      <div
        style={{
          height: "72px",
          background: "var(--color-bg-surface)",
          borderTop: "1px solid var(--color-border-subtle)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "0 16px",
        }}
      >
        {/* Mic button */}
        <button
          onClick={() => setIsRecording((r) => !r)}
          aria-label={isRecording ? "Stop recording" : "Start voice input"}
          className={isRecording ? "animate-mic-ring" : ""}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: isRecording
              ? "var(--color-brand-primary)"
              : "var(--color-bg-elevated)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: isRecording ? "#fff" : "var(--color-text-secondary)",
            flexShrink: 0,
            transition: "background 0.15s, color 0.15s",
            position: "relative",
          }}
        >
          <Mic size={18} />
        </button>

        {/* Text input wrapper */}
        <div style={{ flex: 1, position: "relative" }}>
          <input
            ref={inputRef}
            id="chat-input"
            type="text"
            value={inputValue}
            onChange={(e) => handleInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type or say something... (English, Sinhala, Singlish)"
            aria-label="Type a message"
            autoComplete="off"
            style={{
              width: "100%",
              height: "44px",
              borderRadius: "var(--radius-pill)",
              background: "var(--color-bg-elevated)",
              border: "1px solid var(--color-border-subtle)",
              outline: "none",
              padding: "0 40px 0 16px",
              fontSize: "14px",
              color: "var(--color-text-primary)",
              fontFamily: "var(--font-inter), Inter, sans-serif",
              transition: "border-color 0.15s",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--color-brand-primary)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border-subtle)";
            }}
          />
          {/* Clear button */}
          {!isEmpty && (
            <button
              onClick={() => {
                setInputValue("");
                inputRef.current?.focus();
              }}
              aria-label="Clear input"
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                background: "var(--color-bg-elevated)",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-text-secondary)",
              }}
            >
              <X size={12} />
            </button>
          )}
        </div>

        {/* Send button */}
        <motion.button
          onClick={handleSend}
          aria-label="Send message"
          disabled={isEmpty || state.isTyping}
          whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: "var(--color-brand-primary)",
            border: "none",
            cursor: isEmpty || state.isTyping ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: isEmpty || state.isTyping ? 0.4 : 1,
            flexShrink: 0,
            transition: "opacity 0.15s",
          }}
        >
          <Send
            size={18}
            color="#fff"
            style={{ transform: "rotate(-45deg)" }}
          />
        </motion.button>
      </div>
    </div>
  );
}
