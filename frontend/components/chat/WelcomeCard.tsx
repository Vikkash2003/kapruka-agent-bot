"use client";

// components/chat/WelcomeCard.tsx
import Image from "next/image";
import SuggestionChip from "./SuggestionChip";

const DEFAULT_CHIPS = [
  "🛒 Shop Groceries",
  "🎁 Find a Gift",
  "📦 Track my Order",
  "🔁 Reorder Last Items",
];

export default function WelcomeCard() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        maxWidth: "360px",
        margin: "0 auto",
        padding: "40px 24px",
        gap: "16px",
      }}
    >
      {/* Avatar with pulsing ring */}
      <div
        style={{
          position: "relative",
          width: "72px",
          height: "72px",
        }}
      >
        {/* Pulsing ring */}
        <span
          className="animate-pulse-ring"
          style={{
            position: "absolute",
            inset: "-4px",
            borderRadius: "50%",
          }}
          aria-hidden="true"
        />
        <Image
          src="/naina-avatar.png"
          alt="Naina AI avatar"
          width={72}
          height={72}
          style={{
            borderRadius: "50%",
            border: "2px solid var(--color-brand-primary)",
            objectFit: "cover",
          }}
          priority
        />
      </div>

      {/* Heading */}
      <h1
        style={{
          fontFamily: "var(--font-sora), Sora, sans-serif",
          fontSize: "22px",
          fontWeight: 700,
          color: "var(--color-text-primary)",
          textAlign: "center",
          lineHeight: 1.3,
        }}
      >
        Hey, I&apos;m Naina! 👋
      </h1>

      {/* Subtext */}
      <p
        style={{
          fontSize: "14px",
          color: "var(--color-text-secondary)",
          textAlign: "center",
          lineHeight: 1.6,
        }}
      >
        Your Kapruka shopping buddy. Tell me what you&apos;re looking for —
        in English, Sinhala, or Singlish!
      </p>

      {/* Suggestion chips */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px",
          marginTop: "4px",
        }}
      >
        {DEFAULT_CHIPS.map((chip) => (
          <SuggestionChip key={chip} label={chip} />
        ))}
      </div>
    </div>
  );
}
