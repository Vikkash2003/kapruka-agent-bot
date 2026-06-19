"use client";

// components/chat/ChatBubble.tsx
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { Message } from "@/types/state";
import { formatTime } from "@/lib/utils";
import ProductCardRow from "@/components/product/ProductCardRow";
import OrderTimeline from "@/components/order/OrderTimeline";
import SuggestionChip from "./SuggestionChip";

interface ChatBubbleProps {
  message: Message;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isUser = message.sender === "user";

  const userBubbleVariants: Variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.2, ease: "easeOut" as const } },
  };

  const nainaBubbleVariants: Variants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.2, ease: "easeOut" as const } },
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isUser ? "flex-end" : "flex-start",
        gap: "4px",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Main row: avatar + bubble */}
      <div
        style={{
          display: "flex",
          justifyContent: isUser ? "flex-end" : "flex-start",
          alignItems: "flex-end",
          gap: "8px",
          width: "100%",
        }}
      >
        {/* Naina avatar */}
        {!isUser && (
          <div style={{ flexShrink: 0, width: "28px", height: "28px" }}>
            <Image
              src="/naina-avatar.png"
              alt="Naina"
              width={28}
              height={28}
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                border: "1px solid var(--color-brand-primary)",
              }}
            />
          </div>
        )}

        {/* Bubble */}
        <motion.div
          variants={
            shouldReduceMotion
              ? {}
              : isUser
              ? userBubbleVariants
              : nainaBubbleVariants
          }
          initial="initial"
          animate="animate"
          style={{
            maxWidth: isUser ? "72%" : "80%",
            background: isUser
              ? "var(--color-bg-user-bubble)"
              : "var(--color-bg-naina-bubble)",
            color: isUser
              ? "var(--color-text-inverse)"
              : "var(--color-text-primary)",
            borderRadius: isUser
              ? "var(--radius-md) var(--radius-md) 4px var(--radius-md)"
              : "var(--radius-md) var(--radius-md) var(--radius-md) 4px",
            padding: "12px 16px",
            fontSize: "14px",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            lineHeight: 1.5,
            wordBreak: "break-word",
          }}
        >
          {/* Text content */}
          {message.text && (
            <p style={{ margin: 0 }}>{message.text}</p>
          )}

          {/* Product results */}
          {message.type === "product_results" && message.products && (
            <div style={{ marginTop: message.text ? "12px" : "0" }}>
              <ProductCardRow products={message.products} />
            </div>
          )}

          {/* Order status */}
          {message.type === "order_status" && message.orderStatus && (
            <div style={{ marginTop: message.text ? "12px" : "0" }}>
              <OrderTimeline orderStatus={message.orderStatus} />
            </div>
          )}
        </motion.div>
      </div>

      {/* Timestamp — hover-only */}
      <div
        style={{
          fontSize: "11px",
          color: "var(--color-text-secondary)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.15s",
          padding: isUser ? "0 4px" : "0 36px",
        }}
        aria-hidden={!hovered}
      >
        {formatTime(new Date(message.timestamp))}
      </div>

      {/* Suggestion chips after Naina messages */}
      {!isUser &&
        message.suggestedChips &&
        message.suggestedChips.length > 0 && (
          <div
            style={{
              display: "flex",
              gap: "8px",
              overflowX: "auto",
              padding: "4px 36px",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {message.suggestedChips.map((chip) => (
              <SuggestionChip key={chip} label={chip} />
            ))}
          </div>
        )}
    </div>
  );
}
