"use client";

// components/layout/HeaderBar.tsx
import Image from "next/image";
import { ShoppingCart, MoreVertical } from "lucide-react";
import { useChat } from "@/context/ChatContext";

export default function HeaderBar() {
  const { state, dispatch, cartItemCount } = useChat();

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 50,
        height: "64px",
        background: "var(--color-bg-surface)",
        borderBottom: "1px solid var(--color-border-subtle)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
      }}
    >
      {/* Left: Avatar + Name + Status */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            position: "relative",
            width: "36px",
            height: "36px",
            flexShrink: 0,
          }}
        >
          <Image
            src="/naina-avatar.png"
            alt="Naina AI avatar"
            width={36}
            height={36}
            style={{
              borderRadius: "50%",
              border: "2px solid var(--color-brand-primary)",
              objectFit: "cover",
            }}
            priority
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <span
            style={{
              fontFamily: "var(--font-sora), Sora, sans-serif",
              fontSize: "16px",
              fontWeight: 600,
              color: "var(--color-text-primary)",
              lineHeight: 1,
            }}
          >
            Naina
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            {/* Pulsing green dot */}
            <span
              className="animate-pulse-dot"
              aria-hidden="true"
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "var(--color-success)",
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                color: "var(--color-success)",
                lineHeight: 1,
              }}
            >
              Online
            </span>
          </div>
        </div>
      </div>

      {/* Right: Cart + Menu */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* Cart button */}
        <button
          onClick={() => dispatch({ type: "TOGGLE_CART" })}
          aria-label={`Open cart${cartItemCount > 0 ? `, ${cartItemCount} items` : ""}`}
          style={{
            position: "relative",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--color-text-secondary)",
            transition: "background 0.15s, color 0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-bg-elevated)";
            e.currentTarget.style.color = "var(--color-text-primary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "var(--color-text-secondary)";
          }}
        >
          <ShoppingCart size={24} />
          {cartItemCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "2px",
                right: "2px",
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: "var(--color-brand-primary)",
                color: "#fff",
                fontSize: "10px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                lineHeight: 1,
              }}
            >
              {cartItemCount > 9 ? "9+" : cartItemCount}
            </span>
          )}
        </button>

        {/* Menu button */}
        <button
          aria-label="Open menu"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--color-text-secondary)",
            transition: "background 0.15s, color 0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-bg-elevated)";
            e.currentTarget.style.color = "var(--color-text-primary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "var(--color-text-secondary)";
          }}
        >
          <MoreVertical size={24} />
        </button>
      </div>
    </header>
  );
}
