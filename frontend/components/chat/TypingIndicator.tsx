"use client";

// components/chat/TypingIndicator.tsx
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function TypingIndicator() {
  const shouldReduceMotion = useReducedMotion();

  const dots = [0, 1, 2];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-end",
        gap: "8px",
        marginBottom: "12px",
      }}
      aria-label="Naina is typing"
      role="status"
    >
      {/* Small avatar */}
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

      {/* Bubble with bouncing dots */}
      <div
        style={{
          background: "var(--color-bg-naina-bubble)",
          borderRadius:
            "var(--radius-md) var(--radius-md) var(--radius-md) 4px",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
      >
        {dots.map((i) => (
          <motion.span
            key={i}
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, -6, 0] }
            }
            transition={
              shouldReduceMotion
                ? {}
                : {
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: "easeInOut",
                  }
            }
            style={{
              display: "block",
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--color-text-secondary)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
