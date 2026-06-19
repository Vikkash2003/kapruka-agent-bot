"use client";

// components/chat/ChatTimeline.tsx
import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { useChat } from "@/context/ChatContext";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";
import WelcomeCard from "./WelcomeCard";

// Date separator shown between messages from different days
function DateSeparator({ label }: { label: string }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        margin: "8px 0",
      }}
    >
      <span
        style={{
          background: "var(--color-bg-elevated)",
          color: "var(--color-text-secondary)",
          fontSize: "11px",
          borderRadius: "var(--radius-pill)",
          padding: "4px 12px",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function getDateLabel(date: Date): string {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);
  const msgDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  if (msgDate.getTime() === today.getTime()) return "Today";
  if (msgDate.getTime() === yesterday.getTime()) return "Yesterday";
  return date.toLocaleDateString("en-LK", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ChatTimeline() {
  const { state } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.messages, state.isTyping]);

  const messages = state.messages;

  return (
    <main
      role="log"
      aria-label="Chat with Naina"
      aria-live="polite"
      style={{
        flex: 1,
        overflowY: "auto",
        paddingTop: "64px",
        paddingBottom: "72px",
        paddingLeft: "16px",
        paddingRight: "16px",
        display: "flex",
        flexDirection: "column",
        scrollbarWidth: "thin",
        scrollbarColor: "var(--color-border-subtle) transparent",
      }}
    >
      {/* Empty state */}
      {messages.length === 0 && !state.isTyping && (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <WelcomeCard />
        </div>
      )}

      {/* Message list */}
      {messages.length > 0 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            paddingTop: "16px",
          }}
        >
          {messages.map((msg, index) => {
            const prev = messages[index - 1];
            const showDate =
              !prev ||
              getDateLabel(new Date(msg.timestamp)) !==
                getDateLabel(new Date(prev.timestamp));

            // Reduce gap between consecutive same-sender messages
            const isSameSender = prev && prev.sender === msg.sender;

            return (
              <div
                key={msg.id}
                style={{ marginTop: isSameSender ? "-8px" : "0" }}
              >
                {showDate && (
                  <DateSeparator
                    label={getDateLabel(new Date(msg.timestamp))}
                  />
                )}
                <AnimatePresence>
                  <ChatBubble message={msg} />
                </AnimatePresence>
              </div>
            );
          })}

          {/* Typing indicator */}
          {state.isTyping && <TypingIndicator />}
        </div>
      )}

      {/* Empty + typing: show typing indicator centered */}
      {messages.length === 0 && state.isTyping && (
        <div style={{ padding: "16px" }}>
          <TypingIndicator />
        </div>
      )}

      {/* Scroll sentinel */}
      <div ref={bottomRef} style={{ height: "1px" }} aria-hidden="true" />
    </main>
  );
}
